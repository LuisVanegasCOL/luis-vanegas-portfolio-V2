
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FaCode, FaServer, FaTools, FaLaptopCode, FaJs, FaHtml5, FaCss3Alt, FaReact, FaBootstrap, FaNodeJs, FaJava, FaDatabase, FaGitAlt, FaGithub, FaWindows, FaLinux, FaShieldAlt } from "react-icons/fa";
import { MdComputer, MdStorage, MdApi, MdTrain, MdCloud } from "react-icons/md";
import { SiTypescript, SiVite, SiTailwindcss, SiExpo, SiExpress, SiRailway, SiVercel } from "react-icons/si";
import { BsPhone } from "react-icons/bs";
import { motion } from "framer-motion";
import { useTranslations } from "@/hooks/use-translations";

const SkillsSection = () => {
  const { t } = useTranslations();
  
  // Skill categories with icons
  // Lenguajes de Programación
  const languageSkills = [
    { name: "Java", icon: <FaJava className="text-[#007396]" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
    { name: "Python", icon: <FaReact className="text-[#3776AB]" /> },
    { name: "PHP", icon: <FaReact className="text-[#777BB4]" /> },
  ];

  // Backend y APIs
  const backendSkills = [
    { name: "Spring Boot", icon: <FaReact className="text-[#6DB33F]" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-800 dark:text-gray-300" /> },
    { name: "Flask", icon: <FaReact className="text-black dark:text-white" /> },
    { name: "JWT", icon: <FaReact className="text-black dark:text-white" /> },
    { name: "Postman", icon: <FaReact className="text-[#FF6C37]" /> },
  ];

  // Frontend & UI
  const frontendSkills = [
    { name: "React", icon: <FaReact className="text-blue-400" /> },
    { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
    { name: "Vite", icon: <SiVite className="text-purple-500" /> },
    { name: "Recharts", icon: <FaReact className="text-[#FF4081]" /> },
  ];

  // Diseño y Prototipado
  const designSkills = [
    { name: "Adobe Photoshop", icon: <FaReact className="text-[#31A8FF]" /> },
    { name: "Adobe Illustrator", icon: <FaReact className="text-[#FF9A00]" /> },
  ];

  // Bases de Datos
  const databaseSkills = [
    { name: "PostgreSQL", icon: <FaReact className="text-[#4169E1]" /> },
    { name: "MySQL", icon: <FaDatabase className="text-blue-500" /> },
    { name: "SQLite", icon: <FaReact className="text-[#003B57]" /> },
  ];

  // Análisis y Visualización de Datos
  const dataSkills = [
    { name: "Power BI", icon: <FaReact className="text-[#F2C811]" /> },
    { name: "Excel", icon: <FaReact className="text-[#217346]" /> },
  ];

  // Ciberseguridad & Pentesting
  const securitySkills = [
    { name: "Pentesting", icon: <FaShieldAlt className="text-red-500" /> },
    { name: "Hacking Ético", icon: <FaShieldAlt className="text-orange-500" /> },
    { name: "ISO 27001", icon: <FaShieldAlt className="text-blue-500" /> },
    { name: "Análisis Vulnerabilidades", icon: <FaShieldAlt className="text-purple-500" /> },
    { name: "Gestión Incidentes", icon: <FaShieldAlt className="text-green-500" /> },
    { name: "Firewalls", icon: <FaShieldAlt className="text-orange-600" /> },
    { name: "Criptografía", icon: <FaShieldAlt className="text-indigo-500" /> },
    { name: "Hardening Sistemas", icon: <FaShieldAlt className="text-red-600" /> },
  ];

  // Herramientas de Desarrollo y DevOps
  const devOpsSkills = [
    { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
    { name: "GitHub", icon: <FaGithub className="text-gray-800 dark:text-gray-300" /> },
    { name: "ServiceNow", icon: <FaTools className="text-blue-600" /> },
    { name: "SCCM", icon: <FaTools className="text-purple-600" /> },
    { name: "Office 365", icon: <FaTools className="text-orange-500" /> },
    { name: "Active Directory", icon: <FaTools className="text-blue-700" /> },
    { name: "Exchange", icon: <FaTools className="text-blue-500" /> },
    { name: "ZKTeco", icon: <FaTools className="text-green-600" /> },
    { name: "Vercel", icon: <SiVercel className="text-black dark:text-white" /> },
    { name: "Railway", icon: <SiRailway className="text-gray-800 dark:text-gray-300" /> },
  ];

  // Sistemas Operativos
  const osSkills = [
    { name: "Linux", icon: <FaLinux className="text-black dark:text-white" /> },
    { name: "Windows", icon: <FaWindows className="text-blue-500" /> },
    { name: "Ubuntu", icon: <FaLinux className="text-orange-500" /> },
    { name: "Debian", icon: <FaLinux className="text-red-500" /> },
    { name: "CentOS", icon: <FaLinux className="text-purple-500" /> },
    { name: "Windows Server", icon: <FaWindows className="text-blue-700" /> },
  ];

  // Habilidades Blandas
  const softSkills = [
    { name: "Trabajo en Equipo", icon: <FaReact className="text-green-500" /> },
    { name: "Aprendizaje Autónomo", icon: <FaReact className="text-blue-500" /> },
    { name: "Resolución de Problemas", icon: <FaReact className="text-purple-500" /> },
    { name: "Comunicación Efectiva", icon: <FaReact className="text-orange-500" /> },
    { name: "Liderazgo", icon: <FaReact className="text-red-500" /> },
    { name: "Adaptabilidad", icon: <FaReact className="text-indigo-500" /> },
  ];

  // Animación para los badges de habilidades
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  const renderSkillBadges = (skills: { name: string; icon: JSX.Element }[]) => {
    return (
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-wrap gap-3"
      >
        {skills.map((skill, index) => (
          <motion.div key={index} variants={item}>
            <Badge 
              className="bg-white dark:bg-slate-800 border border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300 px-5 py-3 flex items-center gap-2 text-lg font-semibold shadow-md hover:scale-110"
            >
              {skill.icon}
              {skill.name}
            </Badge>
          </motion.div>
        ))}
      </motion.div>
    );
  };

  return (
    <section id="skills" className="section-padding px-4 md:px-8 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-slate-900 dark:text-white">{t("skills", "title")}</h2>
        <div className="h-1 w-16 bg-purple-500 mb-8"></div>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl">
          {t("skills", "description")}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2"><FaCode /> {t("skills", "programmingLanguages")}</h3>
            {renderSkillBadges(languageSkills)}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2"><FaServer /> {t("skills", "backendApis")}</h3>
            {renderSkillBadges(backendSkills)}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2"><FaLaptopCode /> {t("skills", "frontendUi")}</h3>
            {renderSkillBadges(frontendSkills)}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2"><MdComputer /> {t("skills", "designPrototyping")}</h3>
            {renderSkillBadges(designSkills)}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2"><FaDatabase /> {t("skills", "databases")}</h3>
            {renderSkillBadges(databaseSkills)}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2"><MdCloud /> {t("skills", "dataAnalysis")}</h3>
            {renderSkillBadges(dataSkills)}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2"><FaShieldAlt /> {t("skills", "cybersecurity")}</h3>
            {renderSkillBadges(securitySkills)}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2"><FaTools /> {t("skills", "devOps")}</h3>
            {renderSkillBadges(devOpsSkills)}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2"><FaLaptopCode /> {t("skills", "operatingSystems")}</h3>
            {renderSkillBadges(osSkills)}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2"><FaReact /> Habilidades Blandas</h3>
            {renderSkillBadges(softSkills)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
