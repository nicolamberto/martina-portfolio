import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CtaSection from '@/components/sections/CtaSection';
import ProjectCarousel from '@/components/sections/ProjectCarousel';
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

  const isBranding = project.category === 'branding' && project.gallery?.length;

  return (
    <>
      <section className="relative overflow-hidden bg-white px-6 pt-32 pb-10 md:pt-36 md:pb-14 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.09)_1px,transparent_1px)] bg-[size:48px_48px] md:bg-[size:64px_64px]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <h1 className="text-4xl font-bold uppercase leading-tight tracking-[0.14em] text-blue-600 sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-primary/80 md:text-base md:text-justify">
            {project.description}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-accent px-6 py-2 text-xs font-bold uppercase tracking-[0.16em] text-accent md:text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {isBranding ? (
        <ProjectCarousel images={project.gallery ?? []} title={project.title} />
      ) : (
        <section className="bg-white px-6 py-16 md:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-primary/15 bg-primary/5 text-sm text-primary/35"
                >
                  Mockup pendiente {item}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection />
    </>
  );
}
