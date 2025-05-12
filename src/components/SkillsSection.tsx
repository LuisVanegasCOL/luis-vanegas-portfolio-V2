import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FaCode, FaServer, FaTools, FaLaptopCode, FaJs, FaHtml5, FaCss3Alt, FaReact, FaBootstrap, FaNodeJs, FaJava, FaDatabase, FaGitAlt, FaGithub, FaWindows, FaLinux, FaShieldAlt } from "react-icons/fa";
import { MdComputer, MdStorage, MdApi, MdTrain, MdCloud } from "react-icons/md";
import { SiTypescript, SiVite, SiTailwindcss, SiExpo, SiExpress, SiRailway, SiVercel } from "react-icons/si";
import { BsPhone } from "react-icons/bs";

const SkillsSection = () => {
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
    { name: "Expo", icon: <SiExpo className="text-gray-800" /> },
    { name: "Axios", icon: <MdApi className="text-purple-500" /> },
    { name: "AsyncStorage", icon: <MdStorage className="text-green-500" /> },
    { name: "Vite", icon: <SiVite className="text-purple-500" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> }
  ];
  
  const backendSkills = [
    { name: "Java", icon: <FaJava className="text-red-500" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-800" /> },
    { name: "MySQL", icon: <FaDatabase className="text-blue-500" /> }
  ];
  
  const devOpsSkills = [
    { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
    { name: "Railway", icon: <SiRailway className="text-gray-800" /> },
    { name: "Vercel", icon: <SiVercel className="text-black" /> },
    { name: "GitHub Pages", icon: <FaGithub className="text-gray-800" /> }
  ];
  
  const otherSkills = [
    { name: "Windows", icon: <FaWindows className="text-blue-500" /> },
    { name: "Linux", icon: <FaLinux className="text-black" /> },
    { name: "Servidores", icon: <FaServer className="text-gray-600" /> },
    { name: "Ciberseguridad", icon: <FaShieldAlt className="text-green-500" /> }
  ];

  const renderSkillBadges = (skills: { name: string; icon: JSX.Element }[]) => {
    return skills.map((skill) => (
      <Badge 
        key={skill.name} 
        className="bg-white border border-purple-100 text-purple-700 hover:bg-purple-50 transition-colors px-3 py-1.5 flex items-center gap-1.5 text-sm"
      >
        {skill.icon}
        {skill.name}
      </Badge>
    ));
  };

  return (
    <section id="skills" className="section-padding px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-1">
          <MdComputer className="text-3xl text-purple-500" />
          <h2 className="text-2xl md:text-3xl font-bold">Tecnologías y Habilidades</h2>
        </div>
        <div className="h-1 w-12 bg-purple-500 mb-4"></div>
        <p className="text-base text-muted-foreground mb-6 max-w-2xl">
          A lo largo de mi carrera, he trabajado con diversas tecnologías y herramientas. 
          Estas son algunas de las principales con las que trabajo regularmente.
        </p>

        <Tabs defaultValue="frontend" className="w-full">
          <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-2 md:grid-cols-4 mb-4">
            <TabsTrigger value="frontend" className="flex items-center gap-1.5 text-sm">
              <FaCode className="text-base" />
              Frontend
            </TabsTrigger>
            <TabsTrigger value="backend" className="flex items-center gap-1.5 text-sm">
              <FaServer className="text-base" />
              Backend
            </TabsTrigger>
            <TabsTrigger value="devops" className="flex items-center gap-1.5 text-sm">
              <FaTools className="text-base" />
              DevOps
            </TabsTrigger>
            <TabsTrigger value="other" className="flex items-center gap-1.5 text-sm">
              <FaLaptopCode className="text-base" />
              Otros
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="frontend" className="mt-4">
            <div className="flex flex-wrap gap-2">
              {renderSkillBadges(frontendSkills)}
            </div>
          </TabsContent>
          
          <TabsContent value="backend" className="mt-4">
            <div className="flex flex-wrap gap-2">
              {renderSkillBadges(backendSkills)}
            </div>
          </TabsContent>
          
          <TabsContent value="devops" className="mt-4">
            <div className="flex flex-wrap gap-2">
              {renderSkillBadges(devOpsSkills)}
            </div>
          </TabsContent>
          
          <TabsContent value="other" className="mt-4">
            <div className="flex flex-wrap gap-2">
              {renderSkillBadges(otherSkills)}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default SkillsSection;
