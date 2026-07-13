import type { NavLink, SocialLink } from '@/types';

export const whatsappHref =
  'https://wa.me/5491123456789?text=Hola%20Martina%2C%20quiero%20contarte%20una%20idea%20para%20un%20proyecto.';

export const navLinks: NavLink[] = [
  { label: 'Proyectos', href: '/#proyectos' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Sobre mí', href: '/sobre-mi' },
];

export const socialLinks: SocialLink[] = [
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  { label: 'Behance', href: '#', icon: 'behance' },
];
