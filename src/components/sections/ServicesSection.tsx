'use client';

import AnimatedSection from '@/components/ui/AnimatedSection';
import { services } from '@/data/services';

export default function ServicesSection() {
  return (
    <section id="servicios" className="bg-white py-12 md:py-16 lg:py-20">
      <div className="mb-12 flex w-full items-center gap-4 px-6 lg:px-8">
        <div className="h-px flex-1 bg-blue-600" />
        <span className="rounded-full border-2 border-blue-600 px-6 py-1.5 text-sm font-bold uppercase tracking-[0.18em] text-blue-600 md:text-base">
          Servicios
        </span>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="text-3xl font-black uppercase leading-tight tracking-[0.12em] text-blue-600 sm:text-4xl lg:text-5xl">
            ¿Qué puedo diseñar?
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-primary/70 md:text-lg">
            Trabajo en proyectos visuales que combinan identidad, claridad y
            estrategia, adaptados a distintos formatos y necesidades de marca.
          </p>
        </AnimatedSection>

        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={service.id} delay={index * 0.05}>
              <article className="group flex h-full min-h-[320px] flex-col rounded-2xl border-2 border-blue-600 bg-white p-7 text-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:min-h-[340px] lg:min-h-[320px]">
                <span className="text-lg font-bold uppercase tracking-[0.18em] text-blue-600 md:text-xl">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 text-xl font-bold uppercase leading-snug tracking-[0.12em] text-blue-600">
                  {service.title}
                </h3>
                <div className="mt-3 h-px w-full border-t-2 border-dashed border-blue-600/70" />
                <p className="mt-5 text-base leading-relaxed text-primary/70 md:text-lg">
                  {service.description}
                </p>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
