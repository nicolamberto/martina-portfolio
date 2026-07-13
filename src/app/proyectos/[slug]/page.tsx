import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import CtaSection from '@/components/sections/CtaSection';
import Badge from '@/components/ui/Badge';
import { getProjectBySlug, projects } from '@/data/projects';

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: 'Proyecto no encontrado | Martina' };
  }

  return {
    title: `${project.title} | Martina`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-primary/5 px-6 pt-32 pb-20 md:pt-40 md:pb-28 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,27,45,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,27,45,0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Link
              href="/#proyectos"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary/60 transition hover:text-accent"
            >
              <ArrowLeft size={16} />
              Volver a proyectos
            </Link>
            <Badge variant="accent">{categoryLabel(project.category)}</Badge>
            <h1 className="mt-5 text-4xl font-black uppercase tracking-tight text-primary sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary/70">
              {project.detailDescription ?? project.description}
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-primary/10 bg-white shadow-sm">
            <div className="aspect-[4/3] bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10 flex items-center justify-center text-primary/30">
              <div className="text-center">
                <div className="mx-auto mb-3 h-16 w-16 rounded-2xl border border-primary/10 bg-white/70" />
                <p className="text-sm font-medium">Imagen pendiente</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="rounded-3xl border border-primary/10 bg-primary/5 p-6 md:p-8">
            <dl className="space-y-6">
              <ProjectMeta label="Cliente" value={project.client ?? 'Proyecto personal'} />
              <ProjectMeta label="Año" value={project.year ?? '2026'} />
              <ProjectMeta label="Servicios" value={project.services ?? project.tags.join(', ')} />
            </dl>
          </aside>

          <div>
            <h2 className="text-3xl font-bold text-primary md:text-4xl">
              El proyecto
            </h2>
            <p className="mt-5 text-base leading-relaxed text-primary/70 md:text-lg">
              {project.description}
            </p>
            <p className="mt-4 text-base leading-relaxed text-primary/70 md:text-lg">
              {project.detailDescription}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="aspect-[4/3] rounded-2xl border border-dashed border-primary/15 bg-primary/5 flex items-center justify-center text-sm text-primary/35"
                >
                  Mockup pendiente {item}
                </div>
              ))}
            </div>

            <Link
              href="/#proyectos"
              className="mt-10 inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-primary transition hover:bg-primary hover:text-white"
            >
              Ver más proyectos
              <ExternalLink size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

function ProjectMeta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-[0.25em] text-primary/40">
        {label}
      </dt>
      <dd className="mt-2 text-base font-semibold text-primary">{value}</dd>
    </div>
  );
}

function categoryLabel(category: string): string {
  const labels: Record<string, string> = {
    web: 'Web Site',
    branding: 'Branding',
    redes: 'Redes Sociales',
    papeleria: 'Papelería',
  };
  return labels[category] ?? category;
}
