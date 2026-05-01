import AnimatedSection from "@/components/ui/animated-section";
import {
  SectionContainer,
  SectionEyebrow,
  DisplayTitle,
  AccentDivider,
  SectionLead,
} from "@/components/ui/section";
import { useTranslations } from "@/hooks/use-translations";

const EDUCATION_KEYS = ["education1", "education2", "education3", "education4"] as const;

const EducationSection = () => {
  const { t } = useTranslations();

  return (
    <SectionContainer id="education" bg="slate">
      <AnimatedSection>
        <SectionEyebrow index="02" label={t("resume", "education") as string} />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <DisplayTitle>{t("resume", "education")}</DisplayTitle>
      </AnimatedSection>

      <AccentDivider />

      <AnimatedSection delay={0.15}>
        <div className="mb-16">
          <SectionLead>
            Formación académica entre Colombia y España: ingeniería, máster fullstack y posgrado en ciberseguridad.
          </SectionLead>
        </div>
      </AnimatedSection>

      <div className="border-t border-slate-200 dark:border-slate-800">
        {EDUCATION_KEYS.map((key, idx) => (
          <AnimatedSection key={key} delay={0.05 * idx}>
            <article className="grid md:grid-cols-[140px_1fr] gap-4 md:gap-12 py-8 border-b border-slate-200 dark:border-slate-800 last:border-b-0">
              <div>
                <p className="font-mono text-xs text-slate-400 dark:text-slate-500 mb-1 tracking-wider">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-500 tracking-wider">
                  {t("resume", `${key}Status`)}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400 dark:text-slate-500 mb-2 tracking-wider">
                  {t("resume", `${key}School`)}
                </p>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
                  {t("resume", key)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                  {t("resume", `${key}Description`)}
                </p>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </SectionContainer>
  );
};

export default EducationSection;
