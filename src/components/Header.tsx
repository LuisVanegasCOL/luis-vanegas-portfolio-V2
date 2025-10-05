
import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import LanguageSelector from "./LanguageSelector";
import { useTranslations } from "@/hooks/use-translations";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslations();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="container max-w-7xl mx-auto px-4 flex justify-between items-center">
        <a href="/" className="text-xl font-bold text-primary">
          LV
        </a>
        
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            <li>
              <a href="#about" className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors">
                {t("header", "about")}
              </a>
            </li>
            <li>
              <a href="#projects" className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors">
                {t("header", "projects")}
              </a>
            </li>
            <li>
              <a href="#skills" className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors">
                {t("header", "skills")}
              </a>
            </li>
            <li>
              <a href="#resume" className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors">
                {t("header", "resume")}
              </a>
            </li>
            <li>
              <a href="/informatico/" className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors">
                Informático
              </a>
            </li>
            <li>
              <a href="#contact" className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors">
                {t("header", "contact")}
              </a>
            </li>
          </ul>
        </nav>
        
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <ThemeToggle />
          
          <button
            className="block md:hidden text-slate-700 dark:text-slate-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-x"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-menu"
              >
                <line x1="4" x2="20" y1="12" y2="12"></line>
                <line x1="4" x2="20" y1="6" y2="6"></line>
                <line x1="4" x2="20" y1="18" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </div>
      
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 shadow-lg">
          <nav className="container mx-auto px-4 py-3">
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  className="block py-2 text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("header", "about")}
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="block py-2 text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("header", "projects")}
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="block py-2 text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("header", "skills")}
                </a>
              </li>
              <li>
                <a
                  href="#resume"
                  className="block py-2 text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("header", "resume")}
                </a>
              </li>
              <li>
                <a
                  href="/informatico"
                  className="block py-2 text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Informático
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="block py-2 text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("header", "contact")}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
