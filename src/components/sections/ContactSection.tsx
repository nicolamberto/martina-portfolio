'use client';

import { Send } from 'lucide-react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Button from '@/components/ui/Button';
import { socialLinks } from '@/data/nav';

export default function ContactSection() {
  return (
    <SectionWrapper id="contacto">
      <div className="mx-auto max-w-3xl text-center">
        <AnimatedSection>
          <div className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
            Contacto
          </div>
          <h2 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            Trabajemos juntos
          </h2>
          <p className="mt-4 text-base leading-relaxed text-primary/60">
            ¿Tenés un proyecto en mente? Contame tu idea y la hacemos
            realidad.
          </p>
        </AnimatedSection>

        {/* Formulario placeholder */}
        <AnimatedSection direction="up" delay={0.1}>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 space-y-5 text-left"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="nombre"
                  className="block text-sm font-medium text-primary/70 mb-1.5"
                >
                  Nombre
                </label>
                <input
                  id="nombre"
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm text-primary placeholder:text-primary/30 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-primary/70 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm text-primary placeholder:text-primary/30 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="mensaje"
                className="block text-sm font-medium text-primary/70 mb-1.5"
              >
                Mensaje
              </label>
              <textarea
                id="mensaje"
                rows={5}
                placeholder="Contame sobre tu proyecto..."
                className="w-full resize-none rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm text-primary placeholder:text-primary/30 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div className="text-center">
              <Button
                type="submit"
                size="lg"
                variant="primary"
                className="w-full sm:w-auto"
              >
                <Send size={16} />
                Enviar mensaje
              </Button>
              <p className="mt-3 text-xs text-primary/40">
                {/* TODO: Conectar formulario a backend en etapa 2 */}
                Formulario visual — aún no funcional
              </p>
            </div>
          </form>
        </AnimatedSection>

        {/* Redes sociales */}
        <AnimatedSection direction="up" delay={0.2}>
          <div className="mt-12 border-t border-primary/10 pt-8">
            <p className="mb-4 text-sm font-medium text-primary/50">
              O encontráme en
            </p>
            <div className="flex items-center justify-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/10 text-sm text-primary/50 transition-all hover:border-accent hover:text-accent hover:bg-accent/5"
                  aria-label={link.label}
                >
                  {link.label.charAt(0)}
                </a>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </SectionWrapper>
  );
}
