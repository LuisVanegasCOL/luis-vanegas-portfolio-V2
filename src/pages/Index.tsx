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
        <AnimatedSection delay={0.2}>
          <HeroSection />
        </AnimatedSection>
        
        <AnimatedSection delay={0.4}>
          <ResumeSection />
        </AnimatedSection>
        
        <AnimatedSection delay={0.6}>
          <ProjectsSection />
        </AnimatedSection>
        
        <AnimatedSection delay={0.8}>
          <SkillsSection />
        </AnimatedSection>
        
        <AnimatedSection delay={1.0}>
          <ContactSection />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
