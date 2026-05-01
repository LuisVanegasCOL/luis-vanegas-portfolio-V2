import { useEffect, useMemo, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LanguageSelector from "./LanguageSelector";
import { useTranslations } from "@/hooks/use-translations";
import { useActiveSection } from "@/hooks/use-active-section";

type NavItem = {
  href: string;
  number?: string;
  sectionId?: string;
  label: string;
  external?: boolean;
};

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslations();

  const navItems: NavItem[] = useMemo(
    () => [
      { href: "#about", number: "01", sectionId: "about", label: t("header", "about") as string },
      { href: "#experience", number: "02", sectionId: "experience", label: t("header", "experience") as string },
      { href: "#education", number: "03", sectionId: "education", label: t("header", "education") as string },
      { href: "#ai", number: "04", sectionId: "ai", label: t("header", "ai") as string },
      { href: "#projects", number: "05", sectionId: "projects", label: t("header", "projects") as string },
      { href: "#skills", number: "06", sectionId: "skills", label: t("header", "skills") as string },
      { href: "#contact", number: "07", sectionId: "contact", label: t("header", "contact") as string },
      { href: "/informatico/", label: "Informático", external: true },
    ],
    [t]
  );

  const sectionIds = useMemo(
    () => navItems.filter((i) => i.sectionId).map((i) => i.sectionId as string),
    [navItems]
  );
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between gap-4">
          {/* LEFT: Logo + Status */}
          <div className="flex items-center gap-4">
            <a
              href="#about"
              className="font-mono text-xs font-medium tracking-[0.2em] uppercase text-slate-900 dark:text-white"
            >
              [ LV ]
            </a>
            <span className="hidden xl:flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-slate-400 dark:text-slate-500">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Disponible
            </span>
          </div>

          {/* CENTER: Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  className="group inline-flex items-center gap-1 font-mono text-xs tracking-[0.15em] uppercase text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {item.label}
                  <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.15em] uppercase transition-colors ${
                    active === item.sectionId
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span
                    className={`text-[10px] transition-colors ${
                      active === item.sectionId
                        ? "text-purple-500"
                        : "text-slate-400 dark:text-slate-600"
                    }`}
                  >
                    {item.number}
                  </span>
                  {item.label}
                  {active === item.sectionId && (
                    <span className="absolute -bottom-1.5 left-[1.4rem] right-0 h-px bg-purple-500" />
                  )}
                </a>
              )
            )}
          </nav>

          {/* RIGHT: Lang + Theme + Mobile burger */}
          <div className="flex items-center gap-1 md:gap-2">
            <LanguageSelector />
            <ThemeToggle />
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              className="lg:hidden p-2 text-slate-700 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULL-SCREEN MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden bg-white dark:bg-slate-950 flex flex-col pt-24 pb-12 px-6 md:px-10 overflow-y-auto">
          <div className="max-w-5xl mx-auto w-full flex-1">
            <p className="font-mono text-xs text-slate-400 dark:text-slate-500 tracking-[0.2em] uppercase mb-12">
              <span className="mr-2">— Menú</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse align-middle" />
            </p>

            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group flex items-baseline gap-4 py-3 border-b border-slate-200 dark:border-slate-800 hover:border-purple-500 dark:hover:border-purple-500 transition-colors"
                  >
                    {item.number && (
                      <span
                        className={`font-mono text-xs tracking-[0.2em] ${
                          active === item.sectionId
                            ? "text-purple-500"
                            : "text-slate-400 dark:text-slate-500"
                        }`}
                      >
                        {item.number}
                      </span>
                    )}
                    <span
                      className={`flex-1 text-3xl md:text-4xl font-bold tracking-tight transition-colors ${
                        active === item.sectionId
                          ? "text-slate-900 dark:text-white"
                          : "text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                    {item.external && (
                      <ArrowUpRight className="w-5 h-5 text-slate-400 dark:text-slate-500 self-center" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
