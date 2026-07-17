'use client';

import Image from 'next/image';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { skills } from '@/data/skills';
import { cn } from '@/lib/utils';

interface AboutSectionProps {
  isPage?: boolean;
}

const toolIcons = [
  { name: 'Adobe Illustrator', src: '/images/tools-about/icono-ai.webp' },
  { name: 'Adobe Photoshop', src: '/images/tools-about/icono-ps.webp' },
  { name: 'Adobe Premiere', src: '/images/tools-about/icono-pr.webp' },
  { name: 'Adobe InDesign', src: '/images/tools-about/icono.id.webp' },
  { name: 'Canva', src: '/images/tools-about/icono-canva.webp' },
  { name: 'ChatGPT', src: '/images/tools-about/icono-chat.webp' },
  { name: 'Claude', src: '/images/tools-about/icono-claude.webp' },
  { name: 'CapCut', src: '/images/tools-about/icono-capcut.webp' },
];

const displaySkills = [
  'Identidad visual',
  'Diseño web',
  'Branding',
  'Social media',
  'Papelería',
  'Ploteos',
  'Presentaciones',
  'IA creativa',
  'Sistemas gráficos',
];

export default function AboutSection({ isPage = false }: AboutSectionProps) {
  const skillItems = displaySkills.length
    ? displaySkills
    : skills.map((skill) => skill.name);

  return (
    <section
      id="sobre-mi"
      className={cn(
        'relative isolate overflow-hidden bg-white',
        isPage ? 'min-h-screen pt-28 md:pt-32' : 'py-20 md:py-28',
      )}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(37,99,235,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.09)_1px,transparent_1px)] bg-[size:48px_48px] md:bg-[size:64px_64px]" />

      <div className="pointer-events-none absolute bottom-0 left-0 z-0 hidden h-[calc(100vh-7rem)] w-[50vw] lg:block">
        <Image
          src="/images/foto-marti.png"
          alt="Retrato de Martina"
          width={1050}
          height={1280}
          quality={100}
          priority={isPage}
          sizes="50vw"
          className="absolute bottom-0 left-0 h-auto w-[104%] max-w-[600px] object-contain"
        />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-[1600px] grid-cols-1 gap-16 px-6 lg:grid-cols-[0.55fr_1fr] lg:items-center lg:gap-10 lg:px-8">
        {/* Columna imagen */}
        <div className="relative order-2 -mx-6 min-h-[600px] lg:order-1 lg:mx-0 lg:min-h-[calc(100vh-7rem)]">
          <Image
            src="/images/foto-marti.png"
            alt="Retrato de Martina"
            width={1050}
            height={1280}
            quality={100}
            priority={isPage}
            sizes="(min-width: 1280px) 620px, (min-width: 1024px) 52vw, 95vw"
            className="absolute -bottom-16 left-0 h-auto w-[128%] max-w-none object-contain sm:w-[98%] lg:hidden"
          />
        </div>

        {/* Columna texto */}
        <AnimatedSection direction="right" className="order-1 lg:order-2">
          <div className="mx-auto max-w-none lg:ml-auto lg:mr-0">
            {isPage ? (
              <h1 className="text-4xl font-black uppercase leading-tight tracking-[0.12em] text-blue-600 sm:text-5xl lg:text-6xl">
                ¿Quién soy?
              </h1>
            ) : (
              <h2 className="text-3xl font-black uppercase leading-tight tracking-[0.12em] text-blue-600 sm:text-4xl lg:text-5xl">
                ¿Quién soy?
              </h2>
            )}

            <p className="mt-6 max-w-none text-base leading-relaxed text-primary/80 md:text-xl text-justify">
              Soy Martina, diseñadora gráfica especializada en branding, diseño
              web y comunicación visual. Me interesa crear identidades con
              personalidad, sistemas visuales claros y piezas que funcionen
              tanto en digital como en aplicaciones reales.
            </p>

            {/* Skills */}
            <div className="mt-10">
              <h3 className="mb-5 text-lg font-bold uppercase tracking-[0.18em] text-blue-600">
                Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillItems.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-accent px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-accent md:text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="mt-12">
              <h3 className="mb-6 text-lg font-bold uppercase tracking-[0.18em] text-blue-600">
                Tools
              </h3>
              <div className="flex flex-wrap items-center justify-around gap-4 md:gap-5">
                {toolIcons.map((tool) => (
                  <Image
                    key={tool.name}
                    src={tool.src}
                    alt={tool.name}
                    width={64}
                    height={64}
                    className="h-12 w-12 object-contain md:h-16 md:w-16"
                  />
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
