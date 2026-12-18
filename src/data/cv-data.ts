export type SkillGroup = {
  number: string;
  labelKey: "programmingLanguages" | "frontendUi" | "backendApis" | "cloudDevops" | "databases" | "cybersecurity" | "softSkills";
  items: string[];
};

export const SKILLS_GROUPS: SkillGroup[] = [
  { number: "01", labelKey: "programmingLanguages", items: ["Python", "JavaScript", "TypeScript", "Java", "PHP", "Vue"] },
  { number: "02", labelKey: "frontendUi", items: ["React 18", "Vue 3", "Vite", "Tailwind CSS", "HTML5", "CSS3", "shadcn/ui"] },
  { number: "03", labelKey: "backendApis", items: ["Django", "Django REST Framework", "FastAPI", "Spring Boot", "Node.js", "Express", "Flask"] },
  { number: "04", labelKey: "cloudDevops", items: ["Google Cloud", "Google Cloud Run", "Firebase", "Vercel", "Railway", "Heroku", "Git", "GitHub Actions"] },
  { number: "05", labelKey: "databases", items: ["PostgreSQL", "MySQL", "SQLite", "Firebase Firestore"] },
  { number: "06", labelKey: "cybersecurity", items: ["Pentesting", "Hacking ético", "ISO 27001", "Análisis de vulnerabilidades", "Hardening", "Firewalls"] },
  { number: "07", labelKey: "softSkills", items: ["Trabajo en equipo", "Aprendizaje autónomo", "Resolución de problemas", "Comunicación", "Adaptabilidad"] },
];

export const AI_MODELS = ["OpenAI", "Anthropic Claude", "DeepSeek", "Ollama", "Google AI", "Meta Llama"];

export const AI_PROTOCOLS = [
  "MCPs activos",
  "Model Context Protocol",
  "Agent Development Kit (ADK)",
  "Spec-Driven Development",
  "LLMs locales",
  "API integrations",
];

export const JOB_KEYS = ["currentJob", "previousJob1", "previousJob2", "previousJob3", "previousJob4"] as const;
export const EDUCATION_KEYS = ["education1", "education2", "education3", "education4"] as const;

export const CONTACT = {
  email: "luisvanegraes@gmail.com",
  phone: "+34 711 257 367",
  phoneRaw: "+34711257367",
  location: "Lleida, España",
  linkedin: "https://www.linkedin.com/in/luis-ricardo-vanegas-granados-a4061920a/",
  github: "https://github.com/LuisVanegasCOL",
  website: "luisvanegasdev.es",
} as const;

export const LANGUAGES_SPOKEN = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Profesional" },
  { name: "Catalán", level: "Intermedio" },
];
