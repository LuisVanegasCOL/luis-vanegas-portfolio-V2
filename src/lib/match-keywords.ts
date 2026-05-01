type CvSource = {
  skills: Array<{ items: string[] }>;
  softSkills: string[];
  ai: { models: string[]; protocols: string[] };
  experiences: Array<{ role: string; tasks: string[] }>;
};

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const buildCvKeywords = (cv: CvSource): string[] => {
  const set = new Set<string>();
  const push = (v: string) => {
    const trimmed = v.trim();
    if (trimmed.length >= 2) set.add(trimmed);
  };

  cv.skills.forEach((g) => g.items.forEach(push));
  cv.softSkills.forEach(push);
  cv.ai.models.forEach(push);
  cv.ai.protocols.forEach(push);
  cv.experiences.forEach((e) => push(e.role));

  // Add common shorthand variants for matching, but the displayed match keeps the original casing.
  return Array.from(set);
};

export const findMatches = (jobDescription: string, cvKeywords: string[]): string[] => {
  if (!jobDescription.trim()) return [];

  const haystack = " " + jobDescription.toLowerCase() + " ";
  const seen = new Set<string>();
  const matches: string[] = [];

  for (const keyword of cvKeywords) {
    const normalized = keyword.toLowerCase();
    if (seen.has(normalized)) continue;

    // Use word boundaries when the keyword is alphanumeric only, otherwise substring.
    const isSimple = /^[a-z0-9.+#-]+$/i.test(keyword.replace(/\s+/g, ""));
    const tokens = keyword.split(/\s+/);
    let found = false;

    if (tokens.length === 1 && isSimple) {
      const re = new RegExp(`(^|[^a-z0-9])${escapeRegExp(normalized)}([^a-z0-9]|$)`, "i");
      found = re.test(haystack);
    } else {
      // Multi-word or complex keyword: substring match (case-insensitive)
      found = haystack.includes(normalized);
    }

    if (found) {
      matches.push(keyword);
      seen.add(normalized);
    }
  }

  return matches;
};
