import { useState, useEffect, ReactNode, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

interface RotatingContentProps {
  items: ReactNode[];
  interval?: number;
  className?: string;
  showControls?: boolean;
}

export default function RotatingContent({
  items,
  interval = 8000,
  className = "",
  showControls = true
}: RotatingContentProps) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [next, interval, isPaused]);

  return (
    <div
      className={`group relative ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "linear" }}
          role="region"
          aria-roledescription="carousel-item"
        >
          {items[index]}
        </motion.div>
      </AnimatePresence>

      {showControls && items.length > 1 && (
        <div className="mt-4 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex gap-1">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1 transition-all duration-300 rounded-full ${
                  i === index ? "w-6 bg-accent" : "w-2 bg-border-light hover:bg-text-tertiary"
                }`}
                aria-label={`Ir para slide ${i + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 text-text-tertiary">
            <button onClick={prev} className="hover:text-accent transition-colors">
              <ChevronLeft size={14} />
            </button>
            <button onClick={() => setIsPaused(!isPaused)} className="hover:text-accent transition-colors">
              {isPaused ? <Play size={12} /> : <Pause size={12} />}
            </button>
            <button onClick={next} className="hover:text-accent transition-colors">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
