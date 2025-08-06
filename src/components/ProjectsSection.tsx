import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";
import { useTranslations } from "@/hooks/use-translations";

const ProjectsSection = () => {
  const { t } = useTranslations();
  
  const projects = [
    {
      title: "EcoHuella",
      description: t("projects", "ecohuella"),
      technologies: ["React 18", "TypeScript", "Spring Boot", "Java 17", "MySQL", "Ollama", "JWT", "PWA"],
      liveUrl: "", // Si tienes un enlace demo, colócalo aquí
      githubUrl: "https://github.com/LuisVanegasCOL/EcoHuella",
      year: "2025",
      imageUrl: "/eCOHUELLA.png"
    },
    {
      title: "Marketplace Tarragona",
      description: t("projects", "marketplaceTarragona"),
      technologies: ["React 18", "TypeScript", "Tailwind CSS", "Flask", "Python", "MySQL", "Ollama", "Power BI"],
      liveUrl: "", // Si tienes un enlace demo, colócalo aquí
      githubUrl: "https://github.com/LuisVanegasCOL/Hackathon-TechTalent--Tarragona-2025",
      year: "2025",
      imageUrl: "/HackatonAPP.png"
    },
    {
      title: "MoneyTracker Colombia",
      description: t("projects", "moneyTracker"),
      technologies: ["React 18", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MySQL", "Prisma ORM", "Railway", "Vercel"],
      liveUrl: "https://wallet-flow-control2.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/wallet-flow-control",
      year: "2025",
      imageUrl: "/MoneyTackerAPP.png"
    },
    {
      title: "Híbrido Tatto",
      description: t("projects", "hibridoTatto"),
      technologies: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Shadcn/ui", "React Router", "React Query", "Zod", "React Hook Form"],
      liveUrl: "https://hibrido-tatto.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/HibridoTatto",
      year: "2025",
      imageUrl: "/ProyectoHibridotatto.jpg"
    },
    {
      title: "SistemCity Web",
      description: t("projects", "sistemCity"),
      technologies: ["React 18", "TypeScript", "Tailwind CSS", "Shadcn/UI", "React Router", "React Query", "React Hook Form", "Zod", "Recharts"],
      liveUrl: "https://sistemcity-web.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/SISTEMCITY-web",
      year: "2025",
      imageUrl: "/Sistemcity.jpg"
    },
    {
      title: "Los Simpsons API",
      description: t("projects", "simpsons"),
      technologies: ["HTML5", "CSS3", "Tailwind", "Vite", "TypeScript", "JavaScript"],
      liveUrl: "https://app-los-simpson-luis-vanegas.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/App-Los-Simpson---Luis-Vanegas",
      year: "2025",
      imageUrl: "/ProyectoSimpons.jpg"
    },
    {
      title: "App Ping Pong",
      description: t("projects", "pingPong"),
      technologies: ["React Native Web", "Node.js", "Express.js", "MySQL", "TypeScript", "Railway"],
      liveUrl: "https://luisvanegascol.github.io/AppPingPong/",
      githubUrl: "https://github.com/LuisVanegasCOL/AppPingPong",
      year: "2025",
      imageUrl: "/AppPingpong.jpg"
    },
    {
      title: "Portafolio Personal Anterior",
      description: t("projects", "portfolio"),
      technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      liveUrl: "https://portafolio-luis-vanegas.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/PortafolioLuisVanegas",
      year: "2024",
      imageUrl: "/AnteriorPortafilio.jpg"
    }
  ];

  return (
    <section id="projects" className="section-padding px-6 md:px-10 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-slate-900 dark:text-white">{t("projects", "title")}</h2>
        <div className="h-1 w-16 bg-purple-500 mb-8"></div>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl">
          {t("projects", "description")}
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
              isFeatured={true}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
