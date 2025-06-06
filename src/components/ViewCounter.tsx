
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import AnimatedCounter from "./ui/animated-counter";

const ViewCounter = () => {
  const [viewCount, setViewCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      // Recuperar el número actual de visitas de localStorage
      const storedCount = localStorage.getItem("portfolio-view-count");
      const currentCount = storedCount ? parseInt(storedCount, 10) : 0;
      
      // Incrementar el contador
      const newCount = currentCount + 1;
      
      // Guardar el nuevo valor en localStorage
      localStorage.setItem("portfolio-view-count", newCount.toString());
      
      // Actualizar el estado
      setViewCount(newCount);
      setIsLoading(false);
    } catch (error) {
      console.error("Error al manejar el contador de visitas:", error);
      setIsLoading(false);
    }
  }, []);

  return (
    <Badge variant="outline" className="flex items-center gap-1 py-1 px-3 bg-slate-800/80 backdrop-blur-sm border border-slate-700 shadow-sm">
      <Eye className="h-4 w-4 text-primary" />
      <span className="text-sm font-medium text-slate-300">
        {isLoading ? (
          "cargando..."
        ) : (
          <>
            <AnimatedCounter from={0} to={viewCount} duration={1.5} />
            &nbsp;{viewCount === 1 ? 'visita' : 'visitas'}
          </>
        )}
      </span>
    </Badge>
  );
};

export default ViewCounter;
