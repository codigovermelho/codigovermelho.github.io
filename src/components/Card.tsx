import { ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface CardProps {
  key?: number | string;
  icon?: ReactNode;
  tag?: string;
  title: string;
  description: string;
  linkText?: string;
  href?: string;
  secondaryLinkText?: string;
  secondaryHref?: string;
}

export default function Card({ icon, tag, title, description, linkText = "Explorar", href = "#", secondaryLinkText, secondaryHref }: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-bg-surface border border-border-light p-7 rounded-xl transition-shadow hover:shadow-xl hover:shadow-black/5"
    >
      {icon && <div className="text-accent mb-5">{icon}</div>}
      {tag && <span className="text-[10px] uppercase tracking-wider text-accent font-medium mb-2 block">{tag}</span>}
      <h3 className="text-xl font-semibold mb-3 tracking-tight text-text-primary">{title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed mb-6">{description}</p>
      <div className="flex flex-col gap-3">
        <a
          href={href}
          className="text-xs font-medium text-accent flex items-center gap-1 group transition-all"
        >
          {linkText} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </a>
        {secondaryLinkText && (
          <a
            href={secondaryHref}
            className="text-[10px] font-medium text-text-tertiary hover:text-accent transition-colors"
          >
            {secondaryLinkText}
          </a>
        )}
      </div>
    </motion.div>
  );
}
