import { useState, useEffect } from "react";

interface RotatingBadgeProps {
  words: string[];
  interval?: number;
  className?: string;
}

// Move a função para fora do componente
const generateBadge = (wordList: string[]) => {
  const shuffled = [...wordList];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, 3).join(" · ");
};

export default function RotatingBadge({
  words,
  interval = 6000,
  className = ""
}: RotatingBadgeProps) {
  const [badge, setBadge] = useState(() => generateBadge(words));

  useEffect(() => {
    const timer = setInterval(() => {
      setBadge(generateBadge(words));
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  return (
    <div className={className}>
      {badge}
    </div>
  );
}
