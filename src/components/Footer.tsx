import { Link } from "react-router-dom";
import { Linkedin, Github, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import ViewCounter from "./ViewCounter";
import { useTranslations } from "@/hooks/use-translations";

const Footer = () => {
  const { t } = useTranslations();

  const links = [
    { href: "#about", label: t("footer", "about") as string },
    { href: "#experience", label: t("header", "experience") as string },
    { href: "#education", label: t("header", "education") as string },
    { href: "#ai", label: "IA" },
    { href: "#projects", label: t("footer", "projects") as string },
    { href: "#skills", label: t("footer", "skills") as string },
    { href: "#contact", label: t("footer", "contact") as string },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 px-6 md:px-10 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-5">
            <Link to="/" className="font-mono text-xs text-slate-500 tracking-[0.2em] uppercase mb-4 block">
              [ Luis Vanegas ]
            </Link>
            <p className="text-2xl md:text-3xl font-bold tracking-tight text-white leading-tight max-w-md">
              {t("hero", "subtitle")}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs text-slate-500 tracking-[0.2em] uppercase mb-4">
              {t("footer", "quickLinks")}
            </p>
            <ul className="space-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs text-slate-500 tracking-[0.2em] uppercase mb-4">Contacto</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:luisvanegraes@gmail.com"
                  className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  luisvanegraes@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+34711257367"
                  className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  (+34) 711 257 367
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4" />
                Lleida, España
              </li>
            </ul>

            <div className="flex gap-5 mt-6">
              <a
                href="https://www.linkedin.com/in/luis-ricardo-vanegas-granados-a4061920a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href="https://github.com/LuisVanegasCOL"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" /> GitHub <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="font-mono text-xs text-slate-500 tracking-wider">
            {t("footer", "rights")}
          </p>
          <ViewCounter />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
