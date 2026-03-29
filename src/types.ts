import { ReactNode } from "react";

export interface CardData {
  icon?: ReactNode;
  tag?: string;
  title: string;
  description: string;
  linkText?: string;
  href?: string;
  secondaryLinkText?: string;
  secondaryHref?: string;
}

export interface SectionData {
  id?: string;
  subhead: string | string[];
  title: string | string[];
  children?: ReactNode;
  className?: string;
}
