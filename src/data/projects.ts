import type { Project } from '@/types';

const brandingBase = '/projects/Branding';

const range = (count: number) => Array.from({ length: count }, (_, i) => i + 1);

const pad = (value: number) => String(value).padStart(2, '0');

const donBananaGallery = range(11).map(
  (item) => `${brandingBase}/Don Banana/DonBanana Cafe-${pad(item)}.jpg`,
);

const dnextGallery = range(35).map(
  (item) => `${brandingBase}/dNext/Brandbook dNextLevel-${pad(item)}.jpg`,
);

const hijosDePerraGallery = range(8).map(
  (item) => `${brandingBase}/Hijos de Perra/HIJOS DE PERRA-${pad(item)}.jpg`,
);

const laCigarraGallery = range(8).map(
  (item) => `${brandingBase}/La cigarra/La Cigarra-${pad(item + 2)}.jpg`,
);

const wenimaGallery = range(10).map(
  (item) => `${brandingBase}/we.nima/we.nima-${pad(item)}.jpg`,
);

export const projects: Project[] = [
  {
    id: 'branding-1',
    slug: 'don-banana-cafe',
    title: 'Don Banana Café',
    category: 'branding',
    image: donBananaGallery[0],
    description:
      'Branding completo para una marca de café con estética vintage, lúdica y cercana. El proyecto buscaba diferenciarse de las marcas tradicionales del rubro y construir una identidad con personalidad, humor y guiños retro. La marca debía funcionar tanto para packaging como para piezas gráficas del local.',
    tags: ['Identidad visual', 'Branding', 'Packaging'],
    gallery: donBananaGallery,
  },
  {
    id: 'branding-2',
    slug: 'dnextlevel',
    title: 'dNextLevel',
    category: 'branding',
    image: dnextGallery[0],
    description:
      'Branding completo para una academia de marketing digital orientada a personas que ya tienen conocimientos y buscan potenciar sus habilidades. Se desarrolló el brandbook completo, incluyendo marca, mockups, presentaciones para cursos, aplicaciones digitales y lineamientos visuales para su presencia web.',
    tags: ['Branding', 'Academia digital', 'Presentaciones'],
    gallery: dnextGallery,
  },
  {
    id: 'branding-3',
    slug: 'hijos-de-perra',
    title: 'Hijos de Perra',
    category: 'branding',
    image: hijosDePerraGallery[0],
    description:
      'Identidad visual para una marca de accesorios para perros. La marca vende productos como cuchas y accesorios, y necesitaba una identidad cercana, divertida y reconocible para aplicar en redes sociales, productos y piezas comerciales.',
    tags: ['Identidad visual', 'Pet brand', 'Redes sociales'],
    gallery: hijosDePerraGallery,
  },
  {
    id: 'branding-4',
    slug: 'la-cigarra',
    title: 'La Cigarra',
    category: 'branding',
    image: laCigarraGallery[0],
    description:
      'Manual de marca para un emprendimiento de sales y conservas artesanales. Se trabajó una identidad visual cálida y cuidada, con logos, colores, recursos gráficos, mockups de packaging y ejemplos de publicaciones para redes sociales.',
    tags: ['Branding', 'Manual de marca', 'Packaging'],
    gallery: laCigarraGallery,
  },
  {
    id: 'branding-5',
    slug: 'we-nima',
    title: 'We.nima',
    category: 'branding',
    image: wenimaGallery[0],
    description:
      'Branding completo para una agencia creativa enfocada principalmente en diseño y desarrollo de páginas web. Se desarrolló logo, paleta de color, sistema gráfico, íconos, mockups y recursos visuales para construir una identidad moderna, digital y reconocible.',
    tags: ['Branding', 'Agencia creativa', 'Diseño web'],
    gallery: wenimaGallery,
  },
  {
    id: 'web-1',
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
    id: 'web-2',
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
    id: 'redes-1',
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
    id: 'redes-2',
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
    id: 'papeleria-1',
    slug: 'papeleria-corporativa',
    title: 'Papelería Corporativa',
    category: 'papeleria',
    image: '',
    description:
      'Diseño de papelería completa: tarjetas, hojas membretadas, sobres y carpetas institucionales.',
    tags: ['Tarjetas', 'Corporativa', 'Impresión'],
    client: 'Empresa institucional',
    year: '2025',
    services: 'Papelería, piezas impresas y adaptación de marca',
    detailDescription:
      'Diseño de piezas corporativas listas para impresión, cuidando jerarquías, legibilidad y presencia institucional.',
  },
  {
    id: 'papeleria-2',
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
  { value: 'branding', label: 'Branding' },
  { value: 'web', label: 'Webs' },
  { value: 'redes', label: 'Redes Sociales' },
  { value: 'papeleria', label: 'Papelería' },
  { value: 'todos', label: 'Todos' },
];
