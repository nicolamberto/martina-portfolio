import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

const martinaFont = localFont({
  src: '../../public/fonts/ocraext-font.ttf',
  variable: '--font-martina',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Martina — Diseño Gráfico & Creatividad',
  description:
    'Portfolio de Martina, diseñadora gráfica especializada en branding, diseño web y comunicación visual.',
  // TODO: Actualizar metadata en etapa 2 (Open Graph, imágenes, etc.)
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${martinaFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
