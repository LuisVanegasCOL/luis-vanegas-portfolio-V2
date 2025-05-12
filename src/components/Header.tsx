import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-10 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md py-4 shadow-md"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">
          <span className="text-foreground">Luis</span>
          <span className="text-purple-500">Vanegas</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-foreground/80 hover:text-purple-500 transition-colors">
            Sobre mí
          </a>
          <a href="#skills" className="text-foreground/80 hover:text-purple-500 transition-colors">
            Habilidades
          </a>
          <a href="#resume" className="text-foreground/80 hover:text-purple-500 transition-colors">
            Resumen
          </a>
          <a href="#projects" className="text-foreground/80 hover:text-purple-500 transition-colors">
            Proyectos
          </a>
          <a href="#contact" className="text-foreground/80 hover:text-purple-500 transition-colors">
            Contacto
          </a>
          <Button variant="outline" className="border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white">
            <a 
              href="/Luis Vanegas Curriculum 2025.pdf" 
              download
              className="flex items-center gap-2"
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
              className="text-foreground/80 hover:text-purple-500 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre mí
            </a>
            <a
              href="#skills"
              className="text-foreground/80 hover:text-purple-500 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Habilidades
            </a>
            <a
              href="#resume"
              className="text-foreground/80 hover:text-purple-500 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Resumen
            </a>
            <a
              href="#projects"
              className="text-foreground/80 hover:text-purple-500 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Proyectos
            </a>
            <a
              href="#contact"
              className="text-foreground/80 hover:text-purple-500 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contacto
            </a>
            <Button variant="outline" className="border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white w-full mt-2">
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
