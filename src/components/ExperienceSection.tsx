import AnimatedSection from "@/components/ui/animated-section";
import {
  SectionContainer,
  SectionEyebrow,
  DisplayTitle,
  AccentDivider,
  SectionLead,
} from "@/components/ui/section";
import { useTranslations } from "@/hooks/use-translations";

const JOB_KEYS = ["currentJob", "previousJob1", "previousJob2", "previousJob3", "previousJob4"] as const;

const ExperienceSection = () => {
  const { t } = useTranslations();

  return (
    <SectionContainer id="experience" bg="white">
      <AnimatedSection>
        <SectionEyebrow index="01" label={t("resume", "workExperience") as string} />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <DisplayTitle>{t("resume", "title")}</DisplayTitle>
      </AnimatedSection>

      <AccentDivider />

      <AnimatedSection delay={0.15}>
        <div className="mb-16">
          <SectionLead>{t("hero", "subtitle")}</SectionLead>
        </div>
      </AnimatedSection>

      <div className="border-t border-slate-200 dark:border-slate-800">
        {JOB_KEYS.map((key, idx) => (
          <AnimatedSection key={key} delay={0.05 * idx}>
            <article className="grid md:grid-cols-[140px_1fr] gap-4 md:gap-12 py-8 border-b border-slate-200 dark:border-slate-800 last:border-b-0">
              <div>
                <p className="font-mono text-xs text-slate-400 dark:text-slate-500 mb-1 tracking-wider">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-white uppercase tracking-wide">
                  {idx === 0 ? "Actual" : "Anterior"}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400 dark:text-slate-500 mb-2 tracking-wider">
                  {t("resume", `${key}Company`)}
                </p>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
                  {t("resume", key)}
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                  {(t("resume", `${key}Tasks`) as string[]).map((task, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-slate-400 dark:text-slate-600 shrink-0">·</span>
                      <span className="leading-relaxed">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </SectionContainer>
  );
};

export default ExperienceSection;
