import AnimatedSection from "@/components/ui/animated-section";
import {
  SectionContainer,
  SectionEyebrow,
  DisplayTitle,
  AccentDivider,
  SectionLead,
  SectionSubtle,
  SpecRow,
} from "@/components/ui/section";
import { AI_MODELS, AI_PROTOCOLS } from "@/data/cv-data";
import { useTranslations } from "@/hooks/use-translations";

const AISection = () => {
  const { t } = useTranslations();

  const applications = [
    t("ai", "appProductivity") as string,
    t("ai", "appAutomation") as string,
    t("ai", "appChatbots") as string,
    t("ai", "appAnalytics") as string,
  ];

  return (
    <SectionContainer id="ai" bg="slate">
      <AnimatedSection>
        <SectionEyebrow index="03" label={t("ai", "title") as string} status="Stack activo" />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <DisplayTitle>{t("ai", "subtitle")}</DisplayTitle>
      </AnimatedSection>

      <AccentDivider />

      <AnimatedSection delay={0.15}>
        <div className="mb-20 space-y-4">
          <SectionLead>{t("ai", "highlight")}</SectionLead>
          <SectionSubtle>{t("ai", "description")}</SectionSubtle>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <div className="border-b border-slate-200 dark:border-slate-800">
          <SpecRow number="01" label={t("ai", "modelsTitle") as string} items={AI_MODELS} />
          <SpecRow
            number="02"
            label={t("ai", "protocolsTitle") as string}
            items={AI_PROTOCOLS}
            liveIndex={0}
          />
          <SpecRow
            number="03"
            label={t("ai", "applicationsTitle") as string}
            items={applications}
          />
        </div>
      </AnimatedSection>
    </SectionContainer>
  );
};

export default AISection;
