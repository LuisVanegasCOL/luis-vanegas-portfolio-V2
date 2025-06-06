
import { Link } from "react-router-dom";
import ViewCounter from "./ViewCounter";
import { useTranslations } from "@/hooks/use-translations";

const Footer = () => {
  const { t } = useTranslations();
  
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white py-16 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link to="/" className="text-2xl font-bold">
              <span className="text-white">Luis</span>
              <span className="text-primary">Vanegas</span>
            </Link>
            <p className="mt-4 text-slate-300 leading-relaxed">
              {t("hero", "subtitle")}
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-5 text-white">{t("footer", "quickLinks")}</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-slate-300 hover:text-primary transition-colors">
                  {t("footer", "about")}
                </a>
              </li>
              <li>
                <a href="#resume" className="text-slate-300 hover:text-primary transition-colors">
                  {t("footer", "resume")}
                </a>
              </li>
              <li>
                <a href="#projects" className="text-slate-300 hover:text-primary transition-colors">
                  {t("footer", "projects")}
                </a>
              </li>
              <li>
                <a href="#skills" className="text-slate-300 hover:text-primary transition-colors">
                  {t("footer", "skills")}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-300 hover:text-primary transition-colors">
                  {t("footer", "contact")}
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-5 text-white">{t("contact", "title")}</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-300">
                <div className="text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                (+34) 673 431 587
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <div className="text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </svg>
                </div>
                luisvanegraes@gmail.com
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <div className="text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                Reus, Tarragona, España
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a 
                href="https://www.linkedin.com/in/luis-ricardo-vanegas-granados-a4061920a/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-800 dark:bg-slate-900 p-2 rounded-full text-slate-300 hover:text-primary hover:bg-slate-700 dark:hover:bg-slate-800 transition-colors"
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
                className="bg-slate-800 dark:bg-slate-900 p-2 rounded-full text-slate-300 hover:text-primary hover:bg-slate-700 dark:hover:bg-slate-800 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 dark:border-slate-700 mt-10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400">
            {t("footer", "rights")}
          </p>
          <ViewCounter />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
