import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

const ProjectsSection = () => {
  const projects = [
    {
      title: "MoneyTracker Colombia",
      description: "Aplicación web moderna para gestión de finanzas personales con dashboard interactivo, gráficos en tiempo real y diseño glassmorphism. Incluye autenticación segura y base de datos para seguimiento de ingresos y gastos.",
      technologies: ["React 18", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MySQL", "Prisma ORM", "Railway", "Vercel"],
      liveUrl: "https://wallet-flow-control2.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/wallet-flow-control",
      year: "2025",
      imageUrl: "/MoneyTackerAPP.png"
    },
    {
      title: "Híbrido Tatto",
      description: "Aplicación web moderna para un estudio de tatuajes, construida con React, TypeScript y Vite. Incluye sistema de gestión de citas, galería de trabajos y diseño responsivo.",
      technologies: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Shadcn/ui", "React Router", "React Query", "Zod", "React Hook Form"],
      liveUrl: "https://hibrido-tatto.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/HibridoTatto",
      year: "2025",
      imageUrl: "/ProyectoHibridotatto.jpg"
    },
    {
      title: "SistemCity Web",
      description: "Página web corporativa para una empresa de mantenimiento y reparación de ordenadores. Incluye servicios de soporte técnico, reparación de hardware, instalación de software y asesoría tecnológica personalizada.",
      technologies: ["React 18", "TypeScript", "Tailwind CSS", "Shadcn/UI", "React Router", "React Query", "React Hook Form", "Zod", "Recharts"],
      liveUrl: "https://sistemcity-web.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/SISTEMCITY-web",
      year: "2025",
      imageUrl: "/Sistemcity.jpg"
    },
    {
      title: "Los Simpsons API",
      description: "App web para visualizar personajes de Los Simpsons con filtros avanzados.",
      technologies: ["HTML5", "CSS3", "Tailwind", "Vite", "TypeScript", "JavaScript"],
      liveUrl: "https://app-los-simpson-luis-vanegas.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/App-Los-Simpson---Luis-Vanegas",
      year: "2025",
      imageUrl: "/ProyectoSimpons.jpg"
    },
    {
      title: "App Ping Pong",
      description: "Aplicación web completa para la gestión de torneos y partidos de ping pong. Incluye sistema de rankings, gestión de jugadores y estadísticas en tiempo real.",
      technologies: ["React Native Web", "Node.js", "Express.js", "MySQL", "TypeScript", "Railway"],
      liveUrl: "https://luisvanegascol.github.io/AppPingPong/",
      githubUrl: "https://github.com/LuisVanegasCOL/AppPingPong",
      year: "2025",
      imageUrl: "/AppPingpong.jpg"
    },
    {
      title: "Portafolio Personal Anterior",
      description: "Primera versión de mi portafolio personal con diseño responsivo y optimizado para SEO. Incluye secciones de proyectos, habilidades y experiencia profesional.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      liveUrl: "https://portafolio-luis-vanegas.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/PortafolioLuisVanegas",
      year: "2024",
      imageUrl: "/AnteriorPortafilio.jpg"
    }
  ];

  return (
    <section id="projects" className="section-padding px-6 md:px-10 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Proyectos Destacados</h2>
        <div className="h-1 w-16 bg-purple-500 mb-8"></div>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
          Aquí hay una selección de mis proyectos más recientes y destacados. Cada uno representa 
          diferentes aspectos de mis habilidades y experiencia en desarrollo.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              liveUrl={project.liveUrl}
              githubUrl={project.githubUrl}
              year={project.year}
              imageUrl={project.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
