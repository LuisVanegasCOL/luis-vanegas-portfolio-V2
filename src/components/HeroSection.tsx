import { useCallback, useMemo, useState } from "react";
import { Linkedin, Github, Mail, Phone, ArrowUpRight, ArrowDown, Download, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import AnimatedSection from "@/components/ui/animated-section";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import CVDialog from "@/components/cv/CVDialog";
import { useTranslations } from "@/hooks/use-translations";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/i18n/translations";
import {
  CONTACT,
  JOB_KEYS,
  EDUCATION_KEYS,
  SKILLS_GROUPS,
  AI_MODELS,
  AI_PROTOCOLS,
  LANGUAGES_SPOKEN,
} from "@/data/cv-data";
import { buildCvKeywords, findMatches } from "@/lib/match-keywords";

const linkClass =
  "inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors";

const STATIC_LABELS: Record<
  string,
  { profile: string; languages: string; contact: string; matchHeader: string }
> = {
  es: { profile: "Perfil", languages: "Idiomas", contact: "Contacto", matchHeader: "Stack relevante para este puesto" },
  en: { profile: "Profile", languages: "Languages", contact: "Contact", matchHeader: "Relevant stack for this role" },
  ca: { profile: "Perfil", languages: "Idiomes", contact: "Contacte", matchHeader: "Stack rellevant per a aquest lloc" },
  fr: { profile: "Profil", languages: "Langues", contact: "Contact", matchHeader: "Stack pertinent pour ce poste" },
};

async function loadImageAsJpegDataUrl(url: string, size = 240): Promise<string | undefined> {
  try {
    const res = await fetch(url);
    if (!res.ok) return undefined;
    const blob = await res.blob();
    const bitmap = await createImageBitmap(blob);
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    const scale = Math.max(size / bitmap.width, size / bitmap.height);
    const w = bitmap.width * scale;
    const h = bitmap.height * scale;
    ctx.drawImage(bitmap, (size - w) / 2, (size - h) / 2, w, h);
    return canvas.toDataURL("image/jpeg", 0.9);
  } catch (err) {
    console.warn("No se pudo cargar la foto para el CV:", err);
    return undefined;
  }
}

const HeroSection = () => {
  const { t } = useTranslations();
  const { language } = useLanguage();
  const titleWords = translations[language].hero.title;
  const [isGenerating, setIsGenerating] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const cvKeywords = useMemo(() => {
    return buildCvKeywords({
      skills: SKILLS_GROUPS.filter((g) => g.labelKey !== "softSkills").map((g) => ({ items: g.items })),
      softSkills: SKILLS_GROUPS.find((g) => g.labelKey === "softSkills")?.items ?? [],
      ai: { models: [...AI_MODELS], protocols: [...AI_PROTOCOLS] },
      experiences: JOB_KEYS.map((key) => ({
        role: t("resume", key) as string,
        tasks: t("resume", `${key}Tasks`) as unknown as string[],
      })),
    });
  }, [t]);

  const computeMatches = useCallback(
    (jobDescription: string) => findMatches(jobDescription, cvKeywords),
    [cvKeywords]
  );

  const handleDownloadCV = async (jobDescription = "") => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const [{ generateAndDownloadCV }, photoDataUrl] = await Promise.all([
        import("@/components/cv/CVDocument"),
        loadImageAsJpegDataUrl(`${window.location.origin}/Perfil.webp`),
      ]);
      const labels = STATIC_LABELS[language] ?? STATIC_LABELS.es;

      await generateAndDownloadCV({
        language,
        fullName: "Luis Ricardo Vanegas G.",
        role: t("hero", "subtitle") as string,
        description: t("hero", "description") as string,
        email: CONTACT.email,
        phone: CONTACT.phone,
        location: CONTACT.location,
        linkedin: CONTACT.linkedin,
        github: CONTACT.github,
        photoUrl: photoDataUrl ?? "",
        experiences: JOB_KEYS.map((key) => ({
          company: t("resume", `${key}Company`) as string,
          role: t("resume", key) as string,
          tasks: t("resume", `${key}Tasks`) as unknown as string[],
        })),
        education: EDUCATION_KEYS.map((key) => ({
          degree: t("resume", key) as string,
          school: t("resume", `${key}School`) as string,
          status: t("resume", `${key}Status`) as string,
        })),
        skills: SKILLS_GROUPS.filter((g) => g.labelKey !== "softSkills").map((g) => ({
          label: t("skills", g.labelKey) as string,
          items: g.items,
        })),
        softSkills: SKILLS_GROUPS.find((g) => g.labelKey === "softSkills")?.items ?? [],
        ai: { models: [...AI_MODELS], protocols: [...AI_PROTOCOLS] },
        languagesSpoken: [...LANGUAGES_SPOKEN],
        matchedKeywords: jobDescription ? findMatches(jobDescription, cvKeywords) : undefined,
        labels: {
          profile: labels.profile,
          experience: t("resume", "workExperience") as string,
          education: t("resume", "education") as string,
          languages: labels.languages,
          softSkills: t("skills", "softSkills") as string,
          contact: labels.contact,
          aiAndAutomation: t("ai", "title") as string,
          techStack: t("skills", "title") as string,
          matchHeader: labels.matchHeader,
        },
      });

      toast.success("CV generado correctamente");
      setDialogOpen(false);
    } catch (err) {
      console.error("Error generando CV:", err);
      toast.error("No se pudo generar el CV. Inténtalo de nuevo.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section
      id="about"
      className="min-h-screen pt-32 pb-16 px-6 md:px-10 flex flex-col justify-center bg-white dark:bg-slate-950 relative overflow-hidden"
    >
      {/* Fondo dinámico: blobs animados */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-200/30 dark:bg-purple-900/20 rounded-full blur-[120px] animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute top-[30%] left-[30%] w-[30%] h-[30%] bg-pink-200/20 dark:bg-pink-900/10 rounded-full blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
        <AnimatedSection>
          <div className="flex items-center justify-between mb-12">
            <p className="font-mono text-xs text-slate-400 dark:text-slate-500 tracking-[0.2em] uppercase">
              <span className="mr-2">00</span>
              <span aria-hidden="true" className="mr-2">—</span>
              Portfolio · 2026
            </p>
            <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tracking-[0.2em] uppercase hidden md:flex items-center gap-2">
              Disponible
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </span>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-start">
          <div>
            <AnimatedSection delay={0.05}>
              <p className="font-mono text-sm text-slate-500 dark:text-slate-500 mb-4">
                {t("hero", "greeting")}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-violet-400 leading-[0.95] mb-6">
                Luis Ricardo<br />Vanegas G.
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 mb-8 font-light">
                <TypewriterEffect words={titleWords as string[]} delay={80} loop={true} />
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "3rem" }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="h-px bg-purple-500 mb-8"
              />
            </AnimatedSection>

            <AnimatedSection delay={0.25}>
              <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-10 max-w-2xl">
                {t("hero", "description")}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="flex flex-wrap gap-x-8 gap-y-4 mb-10">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 text-base font-medium text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-white pb-1 hover:text-purple-600 hover:border-purple-600 dark:hover:text-purple-400 dark:hover:border-purple-400 transition-colors"
                >
                  {t("hero", "viewProjects")} <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-base font-medium text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  {t("hero", "contactMe")} <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setDialogOpen(true)}
                  disabled={isGenerating}
                  className="inline-flex items-center gap-1.5 text-base font-medium text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors disabled:opacity-50"
                >
                  {t("resume", "downloadButton")}
                  {isGenerating ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                </button>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.35}>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <a
                  href="https://www.linkedin.com/in/luis-ricardo-vanegas-granados-a4061920a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  href="https://github.com/LuisVanegasCOL"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a href="mailto:luisvanegraes@gmail.com" className={linkClass}>
                  <Mail className="w-4 h-4" /> Email
                </a>
                <a href="tel:+34711257367" className={linkClass}>
                  <Phone className="w-4 h-4" /> +34 711 257 367
                </a>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.1}>
            <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 mx-auto md:mx-0">
              <div className="absolute inset-0 border border-slate-200 dark:border-slate-800" />
              <img
                src="/Perfil.webp"
                alt="Luis Vanegas"
                width="288"
                height="288"
                loading="eager"
                decoding="async"
                className="relative w-full h-full object-cover"
              />
              <span className="absolute -top-2 -left-2 font-mono text-xs text-slate-400 dark:text-slate-500 tracking-[0.2em] bg-white dark:bg-slate-950 px-2">
                01
              </span>
            </div>
          </AnimatedSection>
        </div>
      </div>

      <CVDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onDownload={handleDownloadCV}
        computeMatches={computeMatches}
        isGenerating={isGenerating}
      />
    </section>
  );
};

export default HeroSection;
