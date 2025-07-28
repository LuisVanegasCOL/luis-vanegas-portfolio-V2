import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/ui/animated-section";
import { useParallax } from "@/hooks/use-parallax";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import { motion } from "framer-motion";
import { useTranslations } from "@/hooks/use-translations";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/i18n/translations";

const HeroSection = () => {
  const parallax = useParallax({ speed: 0.05, limit: 30 });
  const { t } = useTranslations();
  const { language } = useLanguage();
  
  const titleWords = translations[language].hero.title;
  
  return (
    <section id="about" className="min-h-screen pt-32 pb-16 px-6 md:px-10 flex flex-col justify-center relative overflow-hidden">
      {/* Background decoration with parallax */}
      <motion.div 
        className="absolute top-24 right-0 w-64 h-64 bg-primary/5 rounded-full filter blur-3xl"
        style={{ x: parallax.x, y: parallax.y }}
      ></motion.div>
      <motion.div 
        className="absolute bottom-12 left-0 w-96 h-96 bg-violet-100 dark:bg-violet-900/20 rounded-full filter blur-3xl"
        style={{ x: -parallax.x / 2, y: -parallax.y / 2 }}
      ></motion.div>
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <AnimatedSection className="order-2 md:order-1">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t("hero", "greeting")} <span className="text-gradient">
              <TypewriterEffect words={titleWords as string[]} delay={80} loop={true} />
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-slate-700 dark:text-slate-300 mb-6">
            {t("hero", "subtitle")}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            {t("hero", "description")}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button 
              className="bg-primary hover:bg-primary/90 rounded-full px-8 py-6 transition-transform hover:scale-105 duration-300"
            >
              <a href="#contact">{t("hero", "contactMe")}</a>
            </Button>
            <Button 
              variant="outline" 
              className="border-slate-300 hover:border-primary hover:bg-white dark:hover:bg-slate-800 rounded-full px-8 py-6 transition-transform hover:scale-105 duration-300"
            >
              <a href="#projects">{t("hero", "viewProjects")}</a>
            </Button>
            <Button
              asChild
              variant="secondary"
              className="rounded-full px-8 py-6 transition-transform hover:scale-105 duration-300 flex items-center gap-2"
            >
              <a href="/Luis Vanegas 2025.pdf" download target="_blank" rel="noopener noreferrer" className="no-underline flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="inline-block">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
                </svg>
                {t("resume", "downloadButton")}
              </a>
            </Button>
          </div>
          
          <div className="flex gap-5 mt-8">
            <a 
              href="https://www.linkedin.com/in/luis-ricardo-vanegas-granados-a4061920a/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white dark:bg-slate-800 p-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-primary hover:border-primary/30 transition-all duration-300 hover:scale-110"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            <a 
              href="https://github.com/LuisVanegasCOL" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white dark:bg-slate-800 p-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-primary hover:border-primary/30 transition-all duration-300 hover:scale-110"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                <path d="M9 18c-4.51 2-5-2-7-2"></path>
              </svg>
            </a>
            <a 
              href="mailto:luisvanegraes@gmail.com" 
              className="bg-white dark:bg-slate-800 p-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-primary hover:border-primary/30 transition-all duration-300 hover:scale-110"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail">
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
            </a>
            <a 
              href="tel:+34673431587" 
              className="bg-white dark:bg-slate-800 p-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-primary hover:border-primary/30 transition-all duration-300 hover:scale-110"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </a>
          </div>
        </AnimatedSection>
        
        <AnimatedSection className="order-1 md:order-2 flex justify-center">
          <div className="relative">
            <motion.div 
              className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-primary to-violet-400 opacity-75 blur-sm"
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut" 
              }}
            ></motion.div>
            <div className="bg-white dark:bg-slate-800 p-1.5 rounded-full relative z-10 shadow-xl">
              <motion.div 
                className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <img 
                  src="/Perfil.png" 
                  alt="Luis Vanegas" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default HeroSection;
