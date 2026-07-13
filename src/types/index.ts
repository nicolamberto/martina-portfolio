// ========================================
// Portfolio — Tipos principales
// ========================================

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  image: string;
  description: string;
  tags: string[];
  client?: string;
  year?: string;
  services?: string;
  detailDescription?: string;
  gallery?: string[];
}

export type ProjectCategory =
  | 'todos'
  | 'web'
  | 'branding'
  | 'redes'
  | 'papeleria';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface Skill {
  name: string;
  level: number; // 0–100
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
