export interface Project {
  id: number;
  title: string;
  /** Short display name used in the work index */
  name?: string;
  description: string;
  longDescription: string;
  tech: string[];
  github?: string;
  live?: string;
  featured?: boolean;
  image?: string;
  caseStudy?: string;
  /** Short category label, e.g. "AI Agent" */
  category?: string;
  /** Domain shown in the browser frame */
  domain?: string;
  /** Accent tint used behind the project image */
  tint?: string;
}

export interface Skill {
  category: string;
  skills: string[];
}

export interface NavLink {
  name: string;
  href: string;
  number: string;
}
