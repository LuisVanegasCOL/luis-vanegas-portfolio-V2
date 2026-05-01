import AnimatedSection from "@/components/ui/animated-section";
import {
  SectionContainer,
  SectionEyebrow,
  DisplayTitle,
  AccentDivider,
  SectionLead,
  SpecRow,
} from "@/components/ui/section";
import { SKILLS_GROUPS } from "@/data/cv-data";
import { useTranslations } from "@/hooks/use-translations";

const SkillsSection = () => {
  const { t } = useTranslations();

  return (
    <SectionContainer id="skills" bg="white">
      <AnimatedSection>
        <SectionEyebrow index="05" label={t("skills", "title") as string} />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <DisplayTitle>{t("skills", "subtitle")}</DisplayTitle>
      </AnimatedSection>

      <AccentDivider />

      <AnimatedSection delay={0.15}>
        <div className="mb-20">
          <SectionLead>{t("skills", "description")}</SectionLead>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <div className="border-b border-slate-200 dark:border-slate-800">
          {SKILLS_GROUPS.map((g) => (
            <SpecRow
              key={g.number}
              number={g.number}
              label={t("skills", g.labelKey) as string}
              items={g.items}
            />
          ))}
        </div>
      </AnimatedSection>
    </SectionContainer>
  );
};

export default SkillsSection;
