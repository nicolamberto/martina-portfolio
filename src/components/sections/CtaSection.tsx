import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import { whatsappHref } from '@/data/nav';

export default function CtaSection() {
  return (
    <SectionWrapper className="relative overflow-hidden border-y border-primary/10 bg-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,27,45,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(15,27,45,0.06)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <h2 className="text-4xl font-black uppercase tracking-tight text-accent sm:text-5xl lg:text-6xl">
          ¿Tenés una idea en mente?
        </h2>
        <p className="mt-5 text-xl font-semibold uppercase tracking-[0.18em] text-primary sm:text-2xl">
          Hagamos que se vea increíble.
        </p>
        <p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-primary/65 md:text-xl">
          Branding, web, redes, presentaciones y piezas visuales con
          personalidad, claridad y estrategia.
        </p>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-9 py-4 text-base font-bold uppercase tracking-[0.18em] text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:px-10 md:py-5"
          >
            <MessageCircle size={18} />
            Hablemos
          </Link>
          <Link
            href="/#proyectos"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary px-9 py-4 text-base font-bold uppercase tracking-[0.18em] text-primary transition hover:-translate-y-0.5 hover:bg-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:px-10 md:py-5"
          >
            Ver proyectos
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
