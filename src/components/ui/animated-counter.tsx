
import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

interface AnimatedCounterProps {
  from: number;
  to: number;
  duration?: number;
  className?: string;
  postfix?: string;
}

const AnimatedCounter = ({ 
  from, 
  to, 
  duration = 1, 
  className = "", 
  postfix = ""
}: AnimatedCounterProps) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, threshold: 0.1 });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration: duration,
        onUpdate: (value) => setCount(Math.round(value)),
        ease: "easeOut",
      });

      return () => controls.stop();
    }
  }, [from, to, inView, duration]);

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {count}{postfix}
    </motion.span>
  );
};

export default AnimatedCounter;
