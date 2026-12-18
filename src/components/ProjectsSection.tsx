import { ArrowUpRight, Github } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";
import {
  SectionContainer,
  SectionEyebrow,
  DisplayTitle,
  AccentDivider,
  SectionLead,
} from "@/components/ui/section";
import OptimizedImage from "./OptimizedImage";
import { trackProjectView } from "@/hooks/use-analytics";
import { useTranslations } from "@/hooks/use-translations";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  year: string;
  imageUrl: string;
};

const ProjectsSection = () => {
  const { t } = useTranslations();

  const projects: Project[] = [
    {
      title: "EcoHuella",
      description: t("projects", "ecohuella") as string,
      technologies: ["React 18", "TypeScript", "Spring Boot", "Java 17", "MySQL", "Ollama", "JWT", "PWA"],
      liveUrl: "",
      githubUrl: "https://github.com/LuisVanegasCOL/EcoHuella",
      year: "2025",
      imageUrl: "/eCOHUELLA.webp",
    },
    {
      title: "Marketplace Tarragona",
      description: t("projects", "marketplaceTarragona") as string,
      technologies: ["React 18", "TypeScript", "Tailwind", "Flask", "Python", "MySQL", "Ollama", "Power BI"],
      liveUrl: "",
      githubUrl: "https://github.com/LuisVanegasCOL/Hackathon-TechTalent--Tarragona-2025",
      year: "2025",
      imageUrl: "/HackatonAPP.webp",
    },
    {
      title: "MoneyTracker Colombia",
      description: t("projects", "moneyTracker") as string,
      technologies: ["React 18", "TypeScript", "Tailwind", "Node.js", "Express", "MySQL", "Prisma", "Railway"],
      liveUrl: "https://wallet-flow-control2.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/wallet-flow-control",
      year: "2025",
      imageUrl: "/MoneyTackerAPP.webp",
    },
    {
      title: "Híbrido Tatto",
      description: t("projects", "hibridoTatto") as string,
      technologies: ["React 18", "TypeScript", "Vite", "Tailwind", "shadcn/ui", "React Query", "Zod"],
      liveUrl: "https://hibrido-tatto.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/HibridoTatto",
      year: "2025",
      imageUrl: "/ProyectoHibridotatto.webp",
    },
    {
      title: "SistemCity Web",
      description: t("projects", "sistemCity") as string,
      technologies: ["React 18", "TypeScript", "Tailwind", "shadcn/ui", "React Query", "Recharts"],
      liveUrl: "https://sistemcity-web.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/SISTEMCITY-web",
      year: "2025",
      imageUrl: "/Sistemcity.webp",
    },
    {
      title: "Los Simpsons API",
      description: t("projects", "simpsons") as string,
      technologies: ["HTML5", "CSS3", "Tailwind", "Vite", "TypeScript"],
      liveUrl: "https://app-los-simpson-luis-vanegas.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/App-Los-Simpson---Luis-Vanegas",
      year: "2025",
      imageUrl: "/ProyectoSimpons.webp",
    },
    {
      title: "App Ping Pong",
      description: t("projects", "pingPong") as string,
      technologies: ["React Native Web", "Node.js", "Express", "MySQL", "TypeScript", "Railway"],
      liveUrl: "https://luisvanegascol.github.io/AppPingPong/",
      githubUrl: "https://github.com/LuisVanegasCOL/AppPingPong",
      year: "2025",
      imageUrl: "/AppPingpong.webp",
    },
    {
      title: "Portafolio Anterior",
      description: t("projects", "portfolio") as string,
      technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      liveUrl: "https://portafolio-luis-vanegas.vercel.app/",
      githubUrl: "https://github.com/LuisVanegasCOL/PortafolioLuisVanegas",
      year: "2024",
      imageUrl: "/AnteriorPortafilio.webp",
    },
  ];

  return (
    <SectionContainer id="projects" bg="slate">
      <AnimatedSection>
        <SectionEyebrow
          index="04"
          label={t("projects", "title") as string}
          status={`${projects.length} proyectos`}
        />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <DisplayTitle>{t("projects", "subtitle")}</DisplayTitle>
      </AnimatedSection>

      <AccentDivider />

      <AnimatedSection delay={0.15}>
        <div className="mb-16">
          <SectionLead>{t("projects", "description")}</SectionLead>
        </div>
      </AnimatedSection>

      <div>
        {projects.map((project, idx) => (
          <AnimatedSection key={project.title} delay={0.05 * idx}>
            <article className={`grid md:grid-cols-[1fr_240px] gap-8 md:gap-12 py-10 border-t border-slate-200 dark:border-slate-800 project-card-hover`}>
              <div>
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tracking-[0.2em]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tracking-[0.2em]">
                    {project.year}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-base text-slate-600 dark:text-slate-400 mb-5 leading-relaxed max-w-2xl">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 mb-6 font-mono text-[13px] text-slate-500 dark:text-slate-500">
                  {project.technologies.map((tech) => (
                    <li key={tech}>
                      <span className="text-slate-300 dark:text-slate-700 mr-1.5">·</span>
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-6 text-sm">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectView(`${project.title} - Live`)}
                      className="inline-flex items-center gap-1.5 text-slate-900 dark:text-white border-b border-slate-900 dark:border-white pb-0.5 hover:text-purple-600 hover:border-purple-600 dark:hover:text-purple-400 dark:hover:border-purple-400 transition-colors"
                    >
                      {t("projects", "viewDemo")}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackProjectView(`${project.title} - GitHub`)}
                    className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Source
                  </a>
                </div>
              </div>

              <div className="order-first md:order-last">
                <div className="aspect-[4/3] overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 project-image-hover">
                  <OptimizedImage
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </SectionContainer>
  );
};

export default ProjectsSection;
