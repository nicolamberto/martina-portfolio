'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import SectionWrapper from '@/components/layout/SectionWrapper';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ProjectCard from '@/components/ui/ProjectCard';
import { projects, projectCategories } from '@/data/projects';
import { cn } from '@/lib/utils';
import type { ProjectCategory } from '@/types';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'todos'>(
    'todos',
  );

  const filteredProjects =
    activeFilter === 'todos'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <SectionWrapper id="proyectos" background="white" className="relative overflow-hidden pt-6 md:pt-8 lg:pt-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[linear-gradient(rgba(15,27,45,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,27,45,0.05)_1px,transparent_1px)]" />

      <AnimatedSection>
        <h2 className="mx-auto max-w-4xl text-center text-3xl font-bold text-blue-600 uppercase leading-snug tracking-[0.12em] sm:text-4xl lg:text-5xl">
          Diseño gráfico, Branding,
          <br className="hidden sm:block" /> UX/UI e IA aplicada
        </h2>
      </AnimatedSection>

      {/* Filtros */}
      <AnimatedSection direction="up" delay={0.1}>
        <div className="mt-20 grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {projectCategories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={cn(
                'w-full rounded-full border px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] transition-all duration-200 cursor-pointer md:text-base',
                activeFilter === cat.value
                  ? 'border-blue-900 bg-blue-700 text-white shadow-sm'
                  : 'border-blue-800 bg-white text-blue-700 hover:border-blue-400 hover:text-blue-400',
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </AnimatedSection>

      {/* Grid de proyectos */}
      <AnimatedSection direction="up" delay={0.2}>
        <div className="mt-20 grid auto-rows-[240px] gap-1 sm:grid-cols-2 md:auto-rows-[300px] lg:grid-cols-6 lg:auto-rows-[260px]">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={cn(
                  'min-w-0 overflow-hidden',
                  index % 5 < 3 ? 'lg:col-span-2' : 'lg:col-span-3',
                  index % 5 >= 3 && 'lg:row-span-2',
                )}
              >
                <ProjectCard
                  project={project}
                  index={index}
                />
              </div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-16 text-center text-primary/40">
            <p>No hay proyectos en esta categoría todavía.</p>
          </div>
        )}
      </AnimatedSection>
    </SectionWrapper>
  );
}
