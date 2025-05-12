import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ResumeSection from "@/components/ResumeSection";
import AnimatedSection from "@/components/ui/animated-section";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Luis Vanegas | Desarrollador Fullstack & Especialista en Ciberseguridad";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <AnimatedSection delay={0.1}>
          <HeroSection />
        </AnimatedSection>
        
        <AnimatedSection delay={0.2}>
          <ResumeSection />
        </AnimatedSection>
        
        <AnimatedSection delay={0.3}>
          <ProjectsSection />
        </AnimatedSection>
        
        <AnimatedSection delay={0.4}>
          <SkillsSection />
        </AnimatedSection>
        
        <AnimatedSection delay={0.5}>
          <ContactSection />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
