
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      // Determinar la sección activa basada en la posición de scroll
      const sections = ["about", "resume", "projects", "skills", "contact"];
      const currentPos = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          
          if (currentPos >= top && currentPos <= top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      // Cerrar el menú móvil si está abierto
      setMobileMenuOpen(false);
      
      // Scroll suave a la sección
      window.scrollTo({
        top: section.offsetTop - 80, // Ajustar para el header
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-10 transition-all duration-500 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md py-4 shadow-md"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">
          <span className="text-foreground">Luis</span>
          <span className="text-primary">Vanegas</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <a 
            href="#about" 
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
            className={`relative transition-colors font-medium ${
              activeSection === "about" 
                ? "text-primary" 
                : "text-slate-600 hover:text-primary"
            } after:absolute after:left-0 after:bottom-[-4px] after:h-0.5 after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-in-out ${
              activeSection === "about" ? "after:scale-x-100" : ""
            } hover:after:scale-x-100`}
          >
            Sobre mí
          </a>
          <a 
            href="#skills" 
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("skills");
            }}
            className={`relative transition-colors font-medium ${
              activeSection === "skills" 
                ? "text-primary" 
                : "text-slate-600 hover:text-primary"
            } after:absolute after:left-0 after:bottom-[-4px] after:h-0.5 after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-in-out ${
              activeSection === "skills" ? "after:scale-x-100" : ""
            } hover:after:scale-x-100`}
          >
            Habilidades
          </a>
          <a 
            href="#resume" 
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("resume");
            }}
            className={`relative transition-colors font-medium ${
              activeSection === "resume" 
                ? "text-primary" 
                : "text-slate-600 hover:text-primary"
            } after:absolute after:left-0 after:bottom-[-4px] after:h-0.5 after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-in-out ${
              activeSection === "resume" ? "after:scale-x-100" : ""
            } hover:after:scale-x-100`}
          >
            Resumen
          </a>
          <a 
            href="#projects" 
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("projects");
            }}
            className={`relative transition-colors font-medium ${
              activeSection === "projects" 
                ? "text-primary" 
                : "text-slate-600 hover:text-primary"
            } after:absolute after:left-0 after:bottom-[-4px] after:h-0.5 after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-in-out ${
              activeSection === "projects" ? "after:scale-x-100" : ""
            } hover:after:scale-x-100`}
          >
            Proyectos
          </a>
          <a 
            href="#contact" 
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
            className={`relative transition-colors font-medium ${
              activeSection === "contact" 
                ? "text-primary" 
                : "text-slate-600 hover:text-primary"
            } after:absolute after:left-0 after:bottom-[-4px] after:h-0.5 after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-in-out ${
              activeSection === "contact" ? "after:scale-x-100" : ""
            } hover:after:scale-x-100`}
          >
            Contacto
          </a>
          <Button className="bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-full px-6 transition-all duration-300 hover:scale-105">
            <a 
              href="/Luis Vanegas Curriculum 2025.pdf" 
              download
              className="flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-download">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Descargar CV
            </a>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg py-6 px-6 md:hidden">
          <nav className="flex flex-col gap-4">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
              className={`text-slate-600 hover:text-primary transition-colors font-medium py-2 ${
                activeSection === "about" ? "text-primary" : ""
              }`}
            >
              Sobre mí
            </a>
            <a
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("skills");
              }}
              className={`text-slate-600 hover:text-primary transition-colors font-medium py-2 ${
                activeSection === "skills" ? "text-primary" : ""
              }`}
            >
              Habilidades
            </a>
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("resume");
              }}
              className={`text-slate-600 hover:text-primary transition-colors font-medium py-2 ${
                activeSection === "resume" ? "text-primary" : ""
              }`}
            >
              Resumen
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
              className={`text-slate-600 hover:text-primary transition-colors font-medium py-2 ${
                activeSection === "projects" ? "text-primary" : ""
              }`}
            >
              Proyectos
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className={`text-slate-600 hover:text-primary transition-colors font-medium py-2 ${
                activeSection === "contact" ? "text-primary" : ""
              }`}
            >
              Contacto
            </a>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white w-full mt-2 transition-all duration-300 hover:scale-105">
              <a 
                href="/Luis Vanegas Curriculum 2025.pdf" 
                download
                className="flex items-center justify-center gap-2 w-full"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-download">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Descargar CV
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
