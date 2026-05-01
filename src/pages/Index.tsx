import { useEffect } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import AISection from "@/components/AISection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/ui/animated-section";

const Index = () => {
  useEffect(() => {
    document.title = "Luis Vanegas | Full Stack Developer · Python · Django · IA";
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <main>
        <HeroSection />

        <AnimatedSection delay={0.1}>
          <ExperienceSection />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <EducationSection />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <AISection />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <ProjectsSection />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <SkillsSection />
        </AnimatedSection>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
