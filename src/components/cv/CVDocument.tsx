import { Document, Page, Text, View, StyleSheet, Image, Link, pdf } from "@react-pdf/renderer";

export type CVData = {
  language: string;
  fullName: string;
  role: string;
  description: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  photoUrl: string;
  experiences: Array<{ company: string; role: string; tasks: string[] }>;
  education: Array<{ degree: string; school: string; status: string }>;
  skills: Array<{ label: string; items: string[] }>;
  softSkills: string[];
  ai: { models: string[]; protocols: string[] };
  languagesSpoken: Array<{ name: string; level: string }>;
  matchedKeywords?: string[];
  labels: {
    profile: string;
    experience: string;
    education: string;
    languages: string;
    softSkills: string;
    contact: string;
    aiAndAutomation: string;
    techStack: string;
    matchHeader: string;
  };
};

const COLORS = {
  ink: "#0f172a",
  body: "#334155",
  muted: "#64748b",
  subtle: "#94a3b8",
  hairline: "#e2e8f0",
  accent: "#7c3aed",
  white: "#ffffff",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 28,
    paddingBottom: 24,
    paddingHorizontal: 30,
    fontSize: 8.5,
    fontFamily: "Helvetica",
    color: COLORS.body,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    paddingBottom: 14,
    borderBottom: `1pt solid ${COLORS.hairline}`,
  },
  photo: {
    width: 56,
    height: 56,
    objectFit: "cover",
  },
  headerText: { flex: 1 },
  eyebrow: {
    fontSize: 7,
    fontFamily: "Courier",
    color: COLORS.subtle,
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  name: {
    fontSize: 19,
    fontFamily: "Helvetica-Bold",
    color: COLORS.ink,
    letterSpacing: -0.4,
  },
  role: {
    fontSize: 9.5,
    color: COLORS.muted,
    marginTop: 2,
  },
  description: {
    fontSize: 8,
    color: COLORS.body,
    marginTop: 6,
    lineHeight: 1.4,
  },
  body: {
    flexDirection: "row",
    marginTop: 14,
    gap: 18,
  },
  left: { width: "32%" },
  right: { flex: 1 },
  sectionLabel: {
    fontSize: 7.5,
    fontFamily: "Helvetica-Bold",
    color: COLORS.ink,
    letterSpacing: 1.4,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  sectionAccent: {
    width: 14,
    height: 1,
    backgroundColor: COLORS.accent,
    marginBottom: 6,
  },
  block: { marginBottom: 14 },
  contactRow: { marginBottom: 3 },
  contactLabel: {
    fontSize: 6.5,
    fontFamily: "Courier",
    color: COLORS.subtle,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 1,
  },
  contactValue: { fontSize: 8.5, color: COLORS.ink },
  contactLink: { fontSize: 8.5, color: COLORS.ink, textDecoration: "none" },
  itemBlock: { marginBottom: 9 },
  itemMeta: {
    fontSize: 6.8,
    fontFamily: "Courier",
    color: COLORS.subtle,
    letterSpacing: 0.7,
    marginBottom: 2,
  },
  itemTitle: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    color: COLORS.ink,
    marginBottom: 3,
  },
  itemSchool: {
    fontSize: 8,
    color: COLORS.muted,
    marginBottom: 2,
  },
  taskRow: { flexDirection: "row", marginBottom: 1.5 },
  taskBullet: { color: COLORS.subtle, marginRight: 4, fontSize: 8 },
  taskText: { flex: 1, fontSize: 8, color: COLORS.body, lineHeight: 1.35 },
  inlineList: { fontSize: 8, color: COLORS.body, lineHeight: 1.5 },
  inlineMono: { fontFamily: "Courier", fontSize: 7.8, color: COLORS.body, lineHeight: 1.55 },
  langRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  langName: { fontSize: 8.5, color: COLORS.ink },
  langLevel: { fontSize: 7.5, color: COLORS.muted, fontFamily: "Courier" },
  techGroup: { marginBottom: 5 },
  techGroupLabel: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: COLORS.ink,
    letterSpacing: 0.6,
    marginBottom: 1,
    textTransform: "uppercase",
  },
  matchBlock: {
    marginTop: 10,
    padding: 8,
    borderLeft: `2pt solid ${COLORS.accent}`,
    backgroundColor: "#faf5ff",
  },
  matchLabel: {
    fontSize: 6.8,
    fontFamily: "Helvetica-Bold",
    color: COLORS.accent,
    letterSpacing: 1,
    marginBottom: 3,
    textTransform: "uppercase",
  },
  matchValue: {
    fontFamily: "Courier",
    fontSize: 8,
    color: COLORS.ink,
    lineHeight: 1.4,
  },
});

const Bullet = ({ children }: { children: string }) => (
  <View style={styles.taskRow}>
    <Text style={styles.taskBullet}>·</Text>
    <Text style={styles.taskText}>{children}</Text>
  </View>
);

const SectionHeader = ({ children }: { children: string }) => (
  <View>
    <View style={styles.sectionAccent} />
    <Text style={styles.sectionLabel}>{children}</Text>
  </View>
);

const CVDocument = ({ data }: { data: CVData }) => (
  <Document
    title={`CV — ${data.fullName}`}
    author={data.fullName}
    subject="Currículum Vitae"
    creator={data.fullName}
    producer="luisvanegasdev.es"
  >
    <Page size="A4" style={styles.page}>
      {/* HEADER */}
      <View style={styles.header}>
        {data.photoUrl && <Image style={styles.photo} src={data.photoUrl} />}
        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>CURRICULUM VITAE · 2026</Text>
          <Text style={styles.name}>{data.fullName}</Text>
          <Text style={styles.role}>{data.role}</Text>
          <Text style={styles.description}>{data.description}</Text>
        </View>
      </View>

      {/* MATCHED KEYWORDS BAND */}
      {data.matchedKeywords && data.matchedKeywords.length > 0 && (
        <View style={styles.matchBlock}>
          <Text style={styles.matchLabel}>{data.labels.matchHeader}</Text>
          <Text style={styles.matchValue}>{data.matchedKeywords.join("  ·  ")}</Text>
        </View>
      )}

      {/* BODY */}
      <View style={styles.body}>
        {/* LEFT */}
        <View style={styles.left}>
          <View style={styles.block}>
            <SectionHeader>{data.labels.contact}</SectionHeader>
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>EMAIL</Text>
              <Link src={`mailto:${data.email}`} style={styles.contactLink}>{data.email}</Link>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>TEL</Text>
              <Text style={styles.contactValue}>{data.phone}</Text>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>UBI</Text>
              <Text style={styles.contactValue}>{data.location}</Text>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>LINKEDIN</Text>
              <Link src={data.linkedin} style={styles.contactLink}>luis-ricardo-vanegas-granados</Link>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>GITHUB</Text>
              <Link src={data.github} style={styles.contactLink}>LuisVanegasCOL</Link>
            </View>
          </View>

          <View style={styles.block}>
            <SectionHeader>{data.labels.education}</SectionHeader>
            {data.education.map((edu, i) => (
              <View key={i} style={styles.itemBlock}>
                <Text style={styles.itemMeta}>{edu.school} · {edu.status}</Text>
                <Text style={styles.itemTitle}>{edu.degree}</Text>
              </View>
            ))}
          </View>

          <View style={styles.block}>
            <SectionHeader>{data.labels.languages}</SectionHeader>
            {data.languagesSpoken.map((lang) => (
              <View key={lang.name} style={styles.langRow}>
                <Text style={styles.langName}>{lang.name}</Text>
                <Text style={styles.langLevel}>{lang.level}</Text>
              </View>
            ))}
          </View>

          {data.softSkills.length > 0 && (
            <View style={styles.block}>
              <SectionHeader>{data.labels.softSkills}</SectionHeader>
              <Text style={styles.inlineList}>{data.softSkills.join("  ·  ")}</Text>
            </View>
          )}
        </View>

        {/* RIGHT */}
        <View style={styles.right}>
          <View style={styles.block}>
            <SectionHeader>{data.labels.experience}</SectionHeader>
            {data.experiences.map((exp, i) => (
              <View key={i} style={styles.itemBlock}>
                <Text style={styles.itemMeta}>{exp.company}</Text>
                <Text style={styles.itemTitle}>{exp.role}</Text>
                {exp.tasks.slice(0, 3).map((task, ti) => (
                  <Bullet key={ti}>{task}</Bullet>
                ))}
              </View>
            ))}
          </View>

          <View style={styles.block}>
            <SectionHeader>{data.labels.aiAndAutomation}</SectionHeader>
            <Text style={styles.techGroupLabel}>Modelos</Text>
            <Text style={styles.inlineMono}>{data.ai.models.join("  ·  ")}</Text>
            <Text style={[styles.techGroupLabel, { marginTop: 4 }]}>Protocolos</Text>
            <Text style={styles.inlineMono}>{data.ai.protocols.join("  ·  ")}</Text>
          </View>

          <View style={styles.block}>
            <SectionHeader>{data.labels.techStack}</SectionHeader>
            {data.skills.map((g) => (
              <View key={g.label} style={styles.techGroup}>
                <Text style={styles.techGroupLabel}>{g.label}</Text>
                <Text style={styles.inlineMono}>{g.items.join("  ·  ")}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </Page>
  </Document>
);

export async function generateAndDownloadCV(data: CVData) {
  const blob = await pdf(<CVDocument data={data} />).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `cv-luis-vanegas-${data.language}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default CVDocument;
