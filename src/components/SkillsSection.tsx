
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FaCode, FaServer, FaTools, FaLaptopCode, FaJs, FaHtml5, FaCss3Alt, FaReact, FaBootstrap, FaNodeJs, FaJava, FaDatabase, FaGitAlt, FaGithub, FaWindows, FaLinux, FaShieldAlt, FaUsers, FaLightbulb, FaCog, FaComments, FaCrown, FaHeart } from "react-icons/fa";
import { MdComputer, MdStorage, MdApi, MdTrain, MdCloud, MdPalette } from "react-icons/md";
import { SiTypescript, SiVite, SiTailwindcss, SiExpo, SiExpress, SiRailway, SiVercel, SiPython, SiPhp, SiSpringboot, SiFlask, SiPostgresql, SiAdobephotoshop, SiAdobeillustrator } from "react-icons/si";
import { BsPhone } from "react-icons/bs";
import { motion } from "framer-motion";
import { useTranslations } from "@/hooks/use-translations";
import AnimatedSection from "@/components/ui/animated-section";

const SkillsSection = () => {
  const { t } = useTranslations();
  
  // Categorías de habilidades organizadas
  const skillCategories = [
    {
      id: "programming",
      title: t("skills", "programmingLanguages"),
      icon: <FaCode className="text-purple-600" />,
      color: "from-purple-500 to-indigo-600",
      skills: [
    { name: "Java", icon: <FaJava className="text-[#007396]" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
        { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
        { name: "PHP", icon: <SiPhp className="text-[#777BB4]" /> },
      ]
    },
    {
      id: "frontend",
      title: t("skills", "frontendUi"),
      icon: <FaLaptopCode className="text-blue-600" />,
      color: "from-blue-500 to-cyan-600",
      skills: [
    { name: "React", icon: <FaReact className="text-blue-400" /> },
    { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
    { name: "Vite", icon: <SiVite className="text-purple-500" /> },
      ]
    },
    {
      id: "backend",
      title: t("skills", "backendApis"),
      icon: <FaServer className="text-green-600" />,
      color: "from-green-500 to-emerald-600",
      skills: [
        { name: "Spring Boot", icon: <SiSpringboot className="text-[#6DB33F]" /> },
        { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
        { name: "Express.js", icon: <SiExpress className="text-gray-800 dark:text-gray-300" /> },
        { name: "Flask", icon: <SiFlask className="text-black dark:text-white" /> },
      ]
    },
    {
      id: "database",
      title: t("skills", "databases"),
      icon: <FaDatabase className="text-orange-600" />,
      color: "from-orange-500 to-red-600",
      skills: [
        { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
        { name: "MySQL", icon: <FaDatabase className="text-blue-500" /> },
        { name: "SQLite", icon: <FaDatabase className="text-[#003B57]" /> },
      ]
    },
    {
      id: "security",
      title: t("skills", "cybersecurity"),
      icon: <FaShieldAlt className="text-red-600" />,
      color: "from-red-500 to-pink-600",
      skills: [
        { name: "Pentesting", icon: <FaShieldAlt className="text-red-500" /> },
        { name: "Hacking Ético", icon: <FaShieldAlt className="text-orange-500" /> },
        { name: "ISO 27001", icon: <FaShieldAlt className="text-blue-500" /> },
        { name: "Análisis Vulnerabilidades", icon: <FaShieldAlt className="text-purple-500" /> },
        { name: "Gestión Incidentes", icon: <FaShieldAlt className="text-green-500" /> },
        { name: "Firewalls", icon: <FaShieldAlt className="text-orange-600" /> },
      ]
    },
    {
      id: "devops",
      title: t("skills", "devOps"),
      icon: <FaTools className="text-indigo-600" />,
      color: "from-indigo-500 to-purple-600",
      skills: [
        { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
        { name: "GitHub", icon: <FaGithub className="text-gray-800 dark:text-gray-300" /> },
        { name: "ServiceNow", icon: <FaTools className="text-blue-600" /> },
        { name: "SCCM", icon: <FaTools className="text-purple-600" /> },
        { name: "Active Directory", icon: <FaTools className="text-blue-700" /> },
        { name: "Vercel", icon: <SiVercel className="text-black dark:text-white" /> },
      ]
    },
    {
      id: "systems",
      title: t("skills", "operatingSystems"),
      icon: <FaLaptopCode className="text-teal-600" />,
      color: "from-teal-500 to-green-600",
      skills: [
        { name: "Linux", icon: <FaLinux className="text-black dark:text-white" /> },
        { name: "Windows", icon: <FaWindows className="text-blue-500" /> },
        { name: "Ubuntu", icon: <FaLinux className="text-orange-500" /> },
        { name: "Windows Server", icon: <FaWindows className="text-blue-700" /> },
      ]
    },
    {
      id: "soft",
      title: "Habilidades Blandas",
      icon: <FaHeart className="text-pink-600" />,
      color: "from-pink-500 to-rose-600",
      skills: [
        { name: "Trabajo en Equipo", icon: <FaUsers className="text-green-500" /> },
        { name: "Aprendizaje Autónomo", icon: <FaLightbulb className="text-blue-500" /> },
        { name: "Resolución de Problemas", icon: <FaCog className="text-purple-500" /> },
        { name: "Comunicación Efectiva", icon: <FaComments className="text-orange-500" /> },
        { name: "Liderazgo", icon: <FaCrown className="text-red-500" /> },
        { name: "Adaptabilidad", icon: <FaHeart className="text-indigo-500" /> },
      ]
    }
  ];

  // Animaciones
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: "easeOut"
      }
    })
  };

  const skillVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1, 
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.4
      }
    })
  };

  const SkillCard = ({ category, index }: { category: any, index: number }) => (
      <motion.div 
      custom={index}
        initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={cardVariants}
    >
      <Card className="h-full border-0 shadow-xl bg-white dark:bg-slate-800 rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
        <CardHeader className={`bg-gradient-to-r ${category.color} text-white p-6`}>
          <CardTitle className="flex items-center gap-3 text-xl font-bold">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              {category.icon}
            </div>
            {category.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {category.skills.map((skill: any, skillIndex: number) => (
              <motion.div
                key={skillIndex}
                custom={skillIndex}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={skillVariants}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-300 group/skill"
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm group-hover/skill:scale-110 transition-transform duration-200">
              {skill.icon}
                  </div>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
              {skill.name}
                  </span>
                </div>
          </motion.div>
        ))}
          </div>
        </CardContent>
      </Card>
      </motion.div>
    );

  return (
    <section id="skills" className="section-padding px-6 md:px-10 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
              {t("skills", "title")}
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mb-6"></div>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          {t("skills", "description")}
        </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
