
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
  const frontendSkills = [
    { name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
    { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-400" /> },
    { name: "React", icon: <FaReact className="text-blue-400" /> },
    { name: "React Native Web", icon: <BsPhone className="text-blue-500" /> },
    { name: "React Navigation", icon: <FaReact className="text-blue-400" /> },
    { name: "React Native Paper", icon: <FaReact className="text-blue-400" /> },
    { name: "Expo", icon: <SiExpo className="text-gray-800 dark:text-gray-300" /> },
    { name: "Axios", icon: <MdApi className="text-purple-500" /> },
    { name: "AsyncStorage", icon: <MdStorage className="text-green-500" /> },
    { name: "Vite", icon: <SiVite className="text-purple-500" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> }
  ];
  
  const backendSkills = [
    { name: "Java", icon: <FaJava className="text-red-500" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-800 dark:text-gray-300" /> },
    { name: "MySQL", icon: <FaDatabase className="text-blue-500" /> }
  ];
  
  const devOpsSkills = [
    { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
    { name: "Railway", icon: <SiRailway className="text-gray-800 dark:text-gray-300" /> },
    { name: "Vercel", icon: <SiVercel className="text-black dark:text-white" /> },
    { name: "GitHub Pages", icon: <FaGithub className="text-gray-800 dark:text-gray-300" /> }
  ];
  
  const otherSkills = [
    { name: "Windows", icon: <FaWindows className="text-blue-500" /> },
    { name: "Linux", icon: <FaLinux className="text-black dark:text-white" /> },
    { name: "Servidores", icon: <FaServer className="text-gray-600 dark:text-gray-400" /> },
    { name: "Ciberseguridad", icon: <FaShieldAlt className="text-green-500" /> }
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
        className="flex flex-wrap gap-2"
      >
        {skills.map((skill, index) => (
          <motion.div key={index} variants={item}>
            <Badge 
              className="bg-white dark:bg-slate-800 border border-purple-100 dark:border-purple-700 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300 px-3 py-1.5 flex items-center gap-1.5 text-sm hover:scale-110"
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
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-1">
          <MdComputer className="text-3xl text-purple-500" />
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{t("skills", "title")}</h2>
        </div>
        <div className="h-1 w-12 bg-purple-500 mb-4"></div>
        <p className="text-base text-slate-600 dark:text-slate-400 mb-6 max-w-2xl">
          {t("skills", "description")}
        </p>

        <Tabs defaultValue="frontend" className="w-full">
          <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-2 md:grid-cols-4 mb-4 bg-white dark:bg-slate-800">
            <TabsTrigger 
              value="frontend" 
              className="flex items-center gap-1.5 text-sm group transition-all duration-300 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 dark:data-[state=active]:bg-purple-900/30 dark:data-[state=active]:text-purple-300"
            >
              <FaCode className="text-base group-data-[state=active]:text-primary transition-colors" />
              {t("skills", "frontend")}
            </TabsTrigger>
            <TabsTrigger 
              value="backend" 
              className="flex items-center gap-1.5 text-sm group transition-all duration-300 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 dark:data-[state=active]:bg-purple-900/30 dark:data-[state=active]:text-purple-300"
            >
              <FaServer className="text-base group-data-[state=active]:text-primary transition-colors" />
              {t("skills", "backend")}
            </TabsTrigger>
            <TabsTrigger 
              value="devops" 
              className="flex items-center gap-1.5 text-sm group transition-all duration-300 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 dark:data-[state=active]:bg-purple-900/30 dark:data-[state=active]:text-purple-300"
            >
              <FaTools className="text-base group-data-[state=active]:text-primary transition-colors" />
              {t("skills", "devops")}
            </TabsTrigger>
            <TabsTrigger 
              value="other" 
              className="flex items-center gap-1.5 text-sm group transition-all duration-300 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 dark:data-[state=active]:bg-purple-900/30 dark:data-[state=active]:text-purple-300"
            >
              <FaLaptopCode className="text-base group-data-[state=active]:text-primary transition-colors" />
              {t("skills", "other")}
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="frontend" className="mt-4">
            {renderSkillBadges(frontendSkills)}
          </TabsContent>
          
          <TabsContent value="backend" className="mt-4">
            {renderSkillBadges(backendSkills)}
          </TabsContent>
          
          <TabsContent value="devops" className="mt-4">
            {renderSkillBadges(devOpsSkills)}
          </TabsContent>
          
          <TabsContent value="other" className="mt-4">
            {renderSkillBadges(otherSkills)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default SkillsSection;
