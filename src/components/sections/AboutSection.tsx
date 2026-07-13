'use client';

import Image from 'next/image';
import SectionWrapper from '@/components/layout/SectionWrapper';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Badge from '@/components/ui/Badge';
import { skills, tools } from '@/data/skills';
import { cn } from '@/lib/utils';

interface AboutSectionProps {
  isPage?: boolean;
}

export default function AboutSection({ isPage = false }: AboutSectionProps) {
  return (
    <SectionWrapper
      id="sobre-mi"
      background="light"
      className={cn(
        'relative overflow-hidden',
        isPage && 'min-h-screen pt-32 md:pt-40',
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,27,45,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,27,45,0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 items-center">
        {/* Columna imagen */}
        <AnimatedSection direction="left">
          <div className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 shadow-sm lg:max-w-md">
            <Image
              src="/images/foto-marti.png"
              alt="Retrato de Martina"
              fill
              priority={isPage}
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 90vw"
              className="object-cover"
            />
          </div>
        </AnimatedSection>

        {/* Columna texto */}
        <AnimatedSection direction="right">
          <div className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
            Quién soy
          </div>
          {isPage ? (
            <h1 className="text-4xl font-black uppercase tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Quién soy
            </h1>
          ) : (
            <h2 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
              Sobre mí
            </h2>
          )}

          <div className="mt-6 space-y-4 text-base leading-relaxed text-primary/70">
            <p>
              Soy Martina, diseñadora gráfica apasionada por convertir ideas
              en experiencias visuales memorables. Me especializo en
              branding, diseño web y comunicación visual estratégica.
            </p>
            <p>
              {/* TODO: Completar biografía real en etapa 2 */}
              Creo en el diseño como herramienta para contar historias y conectar
              emocionalmente con las personas. Cada proyecto es una oportunidad
              para crear algo único y significativo.
            </p>
          </div>

          {/* Skills */}
          <div className="mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary/50 mb-4">
              Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill.name} variant="default">
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary/50 mb-4">
              Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <Badge key={tool} variant="outline">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </SectionWrapper>
  );
}
