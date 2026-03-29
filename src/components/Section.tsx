import { ReactNode } from "react";
import { motion } from "motion/react";
import RotatingContent from "./RotatingContent";

interface SectionProps {
  id?: string;
  subhead: string | string[];
  title: string | string[];
  children: ReactNode;
  className?: string;
}

export default function Section({ id, subhead, title, children, className = "" }: SectionProps) {
  return (
    <motion.section
      id={id}
      className={`py-20 border-b border-border-light last:border-b-0 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          {Array.isArray(subhead) ? (
            <RotatingContent
              items={subhead}
              className="text-xs font-medium uppercase tracking-widest text-text-tertiary mb-3 block"
              interval={4500}
            />
          ) : (
            <span className="text-xs font-medium uppercase tracking-widest text-text-tertiary mb-3 block">
              {subhead}
            </span>
          )}

          {Array.isArray(title) ? (
            <RotatingContent
              items={title}
              className="text-3xl font-medium tracking-tight text-text-primary"
              interval={5500}
            />
          ) : (
            <h2 className="text-3xl font-medium tracking-tight text-text-primary">
              {title}
            </h2>
          )}
        </div>
        {children}
      </div>
    </motion.section>
  );
}
