
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ResumeSection from "@/components/ResumeSection";
import AnimatedSection from "@/components/ui/animated-section";
import ViewCounter from "@/components/ViewCounter";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Luis Vanegas | Desarrollador Fullstack & Especialista en Ciberseguridad";
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        
        <div className="bg-slate-50 relative">
          <div className="absolute top-4 right-4 md:top-6 md:right-6 z-10">
            <ViewCounter />
          </div>
          <AnimatedSection delay={0.1}>
            <ResumeSection />
          </AnimatedSection>
        </div>
        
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
