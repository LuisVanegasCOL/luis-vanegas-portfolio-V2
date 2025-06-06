
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ResumeSection from "@/components/ResumeSection";
import AnimatedSection from "@/components/ui/animated-section";
import { useEffect } from "react";
import { motion } from "framer-motion";

const Index = () => {
  useEffect(() => {
    document.title = "Luis Vanegas | Desarrollador Fullstack & Especialista en Ciberseguridad";
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />
      <main>
        <HeroSection />
        
        <motion.div 
          className="bg-slate-50 dark:bg-slate-900"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <AnimatedSection delay={0.1}>
            <ResumeSection />
          </AnimatedSection>
        </motion.div>
        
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
