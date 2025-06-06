
import { useState, useEffect } from "react";

interface UseParallaxOptions {
  speed?: number;
  direction?: "up" | "down" | "left" | "right";
  limit?: number;
}

export function useParallax(options: UseParallaxOptions = {}) {
  const { speed = 0.1, direction = "up", limit = 20 } = options;
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      let x = (e.clientX - centerX) * speed;
      let y = (e.clientY - centerY) * speed;
      
      // Apply limit
      x = Math.max(Math.min(x, limit), -limit);
      y = Math.max(Math.min(y, limit), -limit);
      
      // Apply direction
      if (direction === "down") y = -y;
      if (direction === "right") x = -x;
      
      setPosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [speed, direction, limit]);

  return position;
}
