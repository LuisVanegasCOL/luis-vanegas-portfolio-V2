import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useTranslations } from "@/hooks/use-translations";
import Atropos from 'atropos/react';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  year: string;
  imageUrl?: string;
  isFeatured?: boolean;
}

const ProjectCard = ({ 
  title, 
  description, 
  technologies, 
  liveUrl, 
  githubUrl,
  year,
  imageUrl = "/placeholder.svg",
  isFeatured = false
}: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useTranslations();
  
  const cardContent = (
    <Card className="overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 transition-shadow duration-300 h-full flex flex-col shadow-sm hover:shadow-xl">
      <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-700" data-atropos-offset="5">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/20"></div>
        <motion.img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.5 }}
          data-atropos-offset="10"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        {isFeatured && (
          <div className="absolute top-4 right-4 z-10" data-atropos-offset="15">
            <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg">
              ⭐ Destacado
            </Badge>
          </div>
        )}
      </div>
      <CardHeader data-atropos-offset="3">
        <div className="flex justify-between items-center mb-2">
          <CardTitle className="text-gradient text-slate-900 dark:text-white" data-atropos-offset="5">{title}</CardTitle>
          <Badge variant="outline" className="border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-400 dark:bg-purple-900/30 dark:text-purple-300" data-atropos-offset="7">
            {year}
          </Badge>
        </div>
        <CardDescription className="text-slate-600 dark:text-slate-400" data-atropos-offset="4">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow" data-atropos-offset="2">
        <div className="flex flex-wrap gap-2 mt-2">
          {technologies.map((tech, index) => (
            <motion.div key={index} whileHover={{ y: -2, scale: 1.05 }}>
              <Badge 
                variant="secondary" 
                className="bg-purple-50 text-purple-700 border border-purple-100 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700"
                data-atropos-offset={isFeatured ? `${3 + (index % 3)}` : undefined}
              >
                {tech}
              </Badge>
            </motion.div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex gap-4" data-atropos-offset="6">
        {liveUrl && (
          <Button variant="default" className="flex-1 bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-800" data-atropos-offset="8">
            <a 
              href={liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full"
            >
              {t("projects", "viewDemo")}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          </Button>
        )}
        <Button variant="outline" className="flex-1 border-purple-200 text-purple-700 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-900/20" data-atropos-offset="8">
          <a 
            href={githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
              <path d="M9 18c-4.51 2-5-2-7-2"></path>
            </svg>
            GitHub
          </a>
        </Button>
      </CardFooter>
    </Card>
  );

  if (isFeatured) {
    return (
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="h-full"
      >
        <Atropos
          className="atropos-banner h-full"
          activeOffset={40}
          shadowScale={1.05}
          onEnter={() => setIsHovered(true)}
          onLeave={() => setIsHovered(false)}
          rotate={true}
          rotateXMax={15}
          rotateYMax={15}
        >
          {cardContent}
        </Atropos>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="h-full"
    >
      {cardContent}
    </motion.div>
  );
};

export default ProjectCard;
