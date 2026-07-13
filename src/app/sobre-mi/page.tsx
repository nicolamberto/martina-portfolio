import type { Metadata } from 'next';
import AboutSection from '@/components/sections/AboutSection';
import CtaSection from '@/components/sections/CtaSection';

export const metadata: Metadata = {
  title: 'Sobre mí | Martina',
  description:
    'Conocé a Martina, diseñadora gráfica especializada en branding, diseño web, redes y comunicación visual.',
};

export default function SobreMiPage() {
  return (
    <>
      <AboutSection isPage />
      <CtaSection />
    </>
  );
}
