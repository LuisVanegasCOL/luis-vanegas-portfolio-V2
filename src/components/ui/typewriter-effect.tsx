
"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypewriterEffectProps {
  words: string[];
  className?: string;
  cursorClassName?: string;
  delay?: number;
  loop?: boolean;
}

export const TypewriterEffect = ({
  words,
  className,
  cursorClassName,
  delay = 100,
  loop = true,
}: TypewriterEffectProps) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(delay);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentWord = words[currentWordIndex];
      
      if (isDeleting) {
        // Deleting characters
        setCurrentText(currentWord.substring(0, currentText.length - 1));
        setTypingSpeed(delay / 2); // Faster deletion
        
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(delay * 2); // Pause after deletion
        }
      } else {
        // Typing characters
        setCurrentText(currentWord.substring(0, currentText.length + 1));
        setTypingSpeed(delay); // Normal typing speed
        
        if (currentText === currentWord) {
          if (loop || currentWordIndex < words.length - 1) {
            setTypingSpeed(delay * 3); // Pause at end of word
            setTimeout(() => {
              setIsDeleting(true);
            }, 1500);
          }
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, currentWordIndex, delay, isDeleting, loop, words, typingSpeed]);

  return (
    <span className={cn("inline-flex items-center text-foreground align-middle", className)}>
      <span className="inline-block overflow-hidden">{currentText}</span>
      <span className={cn("ml-1 inline-block h-5 w-[3px] animate-blink bg-primary", cursorClassName)}></span>
    </span>
  );
};
