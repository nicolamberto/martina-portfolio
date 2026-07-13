import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'proj-1',
    slug: 'branding-estudio-creativo',
    title: 'Branding Estudio Creativo',
    category: 'branding',
    image: '',
    description:
      'Identidad visual completa para un estudio creativo: logotipo, paleta cromática, tipografía y aplicaciones.',
    tags: ['Logotipo', 'Paleta', 'Tipografía'],
    client: 'Estudio Creativo',
    year: '2026',
    services: 'Branding, identidad visual y aplicaciones',
    detailDescription:
      'Un sistema visual pensado para ordenar la personalidad de la marca y llevarla a piezas digitales e impresas con coherencia.',
  },
  {
    id: 'proj-2',
    slug: 'ecommerce-moda',
    title: 'E-commerce Moda',
    category: 'web',
    image: '',
    description:
      'Diseño y desarrollo de tienda online con experiencia de usuario cuidada y enfoque mobile-first.',
    tags: ['UI/UX', 'Desarrollo', 'Shopify'],
    client: 'Marca de moda',
    year: '2026',
    services: 'Diseño web, UI/UX y dirección visual',
    detailDescription:
      'Diseño de una experiencia de compra simple, visual y mobile-first, enfocada en destacar productos y facilitar la conversión.',
  },
  {
    id: 'proj-3',
    slug: 'redes-sociales-marca-personal',
    title: 'Redes Sociales — Marca Personal',
    category: 'redes',
    image: '',
    description:
      'Estrategia visual y diseño de contenido para redes sociales de una marca personal.',
    tags: ['Instagram', 'LinkedIn', 'Plantillas'],
    client: 'Marca personal',
    year: '2025',
    services: 'Redes sociales, templates y sistema visual',
    detailDescription:
      'Creación de una línea visual flexible para comunicar contenido de forma consistente sin perder frescura ni personalidad.',
  },
  {
    id: 'proj-4',
    slug: 'papeleria-corporativa',
    title: 'Papelería Corporativa',
    category: 'papeleria',
    image: '',
    description:
      'Diseño de papelería completa: tarjetas, hojas membretadas, sobres y carpetas institucionales.',
    tags: ['Tarjetas', ' corporativa', 'Impresión'],
    client: 'Empresa institucional',
    year: '2025',
    services: 'Papelería, piezas impresas y adaptación de marca',
    detailDescription:
      'Diseño de piezas corporativas listas para impresión, cuidando jerarquías, legibilidad y presencia institucional.',
  },
  {
    id: 'proj-5',
    slug: 'landing-page-startup',
    title: 'Landing Page — Startup',
    category: 'web',
    image: '',
    description:
      'Landing page conversacional con animaciones suaves y llamado a la acción estratégico.',
    tags: ['Landing', 'Animación', 'CTA'],
    client: 'Startup digital',
    year: '2026',
    services: 'Landing page, UI y estrategia visual',
    detailDescription:
      'Una landing orientada a explicar rápido la propuesta de valor, sostener interés visual y guiar hacia una acción clara.',
  },
  {
    id: 'proj-6',
    slug: 'rebranding-marca-gastronomica',
    title: 'Rebranding Marca Gastronómica',
    category: 'branding',
    image: '',
    description:
      'Renovación completa de identidad visual para un restaurante: desde el logo hasta la carta.',
    tags: ['Rebranding', 'Gastronomía', 'Packaging'],
    client: 'Restaurante local',
    year: '2025',
    services: 'Rebranding, packaging y menú',
    detailDescription:
      'Actualización integral de identidad para darle más personalidad, orden y reconocimiento a la marca gastronómica.',
  },
  {
    id: 'proj-7',
    slug: 'contenido-visual-para-redes',
    title: 'Contenido Visual para Redes',
    category: 'redes',
    image: '',
    description:
      'Pack de diseños para redes sociales: historias, posts y cubiertas destacadas coherentes.',
    tags: ['Posts', 'Historias', 'Feed'],
    client: 'Emprendimiento digital',
    year: '2025',
    services: 'Diseño para redes, stories y dirección de arte',
    detailDescription:
      'Pack visual para sostener una presencia profesional en redes, con piezas editables y una estética reconocible.',
  },
  {
    id: 'proj-8',
    slug: 'set-papeleria-artesanal',
    title: 'Set de Papelería Artesanal',
    category: 'papeleria',
    image: '',
    description:
      'Papelería con estética artesanal para una marca de ilustración y diseño autoral.',
    tags: ['Artesanal', 'Ilustración', 'Editorial'],
    client: 'Marca autoral',
    year: '2025',
    services: 'Papelería, editorial e ilustración aplicada',
    detailDescription:
      'Piezas con sensibilidad artesanal, pensadas para transmitir cercanía, detalle y una experiencia de marca cuidada.',
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const projectCategories: {
  value: Project['category'] | 'todos';
  label: string;
}[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'web', label: 'Web Site' },
  { value: 'branding', label: 'Branding' },
  { value: 'redes', label: 'Redes Sociales' },
  { value: 'papeleria', label: 'Papelería' },
];
