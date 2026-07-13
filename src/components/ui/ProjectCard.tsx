'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative h-full overflow-hidden bg-primary/5"
    >
      <Link href={`/proyectos/${project.slug}`} className="relative block h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 flex items-center justify-center overflow-hidden">
          {project.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
            <div className="flex flex-col items-center gap-3 text-primary/30 transition-transform duration-500 group-hover:scale-105">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
              <span className="text-sm font-bold uppercase tracking-[0.16em]">
                Imagen placeholder
              </span>
            </div>
          )}
        </div>

        <span className="absolute right-4 top-4 z-10 rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
          {categoryLabel(project.category)}
        </span>

        {/* Overlay: visible en mobile, aparece en hover en desktop */}
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-primary/90 via-primary/35 to-transparent p-5 opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 lg:p-7">
          <div className="transition-transform duration-300 md:translate-y-4 md:group-hover:translate-y-0">
            <h3 className="text-2xl font-black uppercase leading-tight tracking-[0.08em] text-white">
              {project.title}
            </h3>
            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/75 md:text-base">
              {project.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-white">
              Ver proyecto <ArrowUpRight size={18} />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function categoryLabel(category: Project['category']): string {
  const labels: Record<string, string> = {
    web: 'Web Site',
    branding: 'Branding',
    redes: 'Redes Sociales',
    papeleria: 'Papelería',
  };
  return labels[category] ?? category;
}
