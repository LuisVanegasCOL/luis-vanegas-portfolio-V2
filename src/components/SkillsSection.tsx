
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SkillsSection = () => {
  // Skill categories
  const frontendSkills = [
    "JavaScript", "TypeScript", "HTML5", "CSS3", "React", 
    "React Native Web", "React Navigation", "React Native Paper", 
    "Expo", "Axios", "AsyncStorage", "Vite", "Bootstrap", "Tailwind CSS"
  ];
  
  const backendSkills = [
    "Java", "Node.js", "Express.js", "MySQL"
  ];
  
  const devOpsSkills = [
    "Git", "Railway", "Vercel", "GitHub Pages"
  ];
  
  const otherSkills = [
    "Windows", "Linux", "Servidores", "Ciberseguridad"
  ];

  const renderSkillBadges = (skills: string[]) => {
    return skills.map((skill) => (
      <Badge 
        key={skill} 
        className="bg-white border border-purple-100 text-purple-700 hover:bg-purple-50 transition-colors px-4 py-2"
      >
        {skill}
      </Badge>
    ));
  };

  return (
    <section id="skills" className="section-padding px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Tecnologías y Habilidades</h2>
        <div className="h-1 w-16 bg-purple-500 mb-8"></div>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
          A lo largo de mi carrera, he trabajado con diversas tecnologías y herramientas. 
          Estas son algunas de las principales con las que trabajo regularmente.
        </p>

        <Tabs defaultValue="frontend" className="w-full">
          <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-2 md:grid-cols-4 mb-8">
            <TabsTrigger value="frontend">Frontend</TabsTrigger>
            <TabsTrigger value="backend">Backend</TabsTrigger>
            <TabsTrigger value="devops">DevOps</TabsTrigger>
            <TabsTrigger value="other">Otros</TabsTrigger>
          </TabsList>
          
          <TabsContent value="frontend" className="mt-6">
            <div className="flex flex-wrap gap-3">
              {renderSkillBadges(frontendSkills)}
            </div>
          </TabsContent>
          
          <TabsContent value="backend" className="mt-6">
            <div className="flex flex-wrap gap-3">
              {renderSkillBadges(backendSkills)}
            </div>
          </TabsContent>
          
          <TabsContent value="devops" className="mt-6">
            <div className="flex flex-wrap gap-3">
              {renderSkillBadges(devOpsSkills)}
            </div>
          </TabsContent>
          
          <TabsContent value="other" className="mt-6">
            <div className="flex flex-wrap gap-3">
              {renderSkillBadges(otherSkills)}
            </div>
          </TabsContent>
        </Tabs>
        
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-4">Educación y Certificados</h3>
          <ul className="space-y-6">
            <li className="bg-white p-6 rounded-lg border border-border">
              <div className="flex justify-between">
                <div>
                  <h4 className="font-bold">Especialización en Ciberseguridad</h4>
                  <p className="text-muted-foreground">Universidad Autónoma de Occidente Cali</p>
                </div>
                <Badge variant="outline" className="border-purple-200 text-purple-700">
                  En curso - 2025
                </Badge>
              </div>
            </li>
            <li className="bg-white p-6 rounded-lg border border-border">
              <div className="flex justify-between">
                <div>
                  <h4 className="font-bold">Ingeniería de Sistemas</h4>
                  <p className="text-muted-foreground">Universitaria de Colombia</p>
                </div>
                <Badge variant="outline" className="border-purple-200 text-purple-700">
                  2022
                </Badge>
              </div>
            </li>
            <li className="bg-white p-6 rounded-lg border border-border">
              <div className="flex justify-between">
                <div>
                  <h4 className="font-bold">Máster en Diseño y Desarrollo de Aplicaciones Web Fullstack</h4>
                  <p className="text-muted-foreground">CIPSA, Barcelona</p>
                </div>
                <Badge variant="outline" className="border-purple-200 text-purple-700">
                  En curso - 2025
                </Badge>
              </div>
            </li>
            <li className="bg-white p-6 rounded-lg border border-border">
              <div className="flex justify-between">
                <div>
                  <h4 className="font-bold">Bootcamp en Desarrollo Web Fullstack con Java</h4>
                  <p className="text-muted-foreground">Tech Talent Mas Carandell</p>
                </div>
                <Badge variant="outline" className="border-purple-200 text-purple-700">
                  En curso - 2025
                </Badge>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
