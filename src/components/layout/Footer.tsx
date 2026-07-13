import Link from 'next/link';
import Image from 'next/image';
import { navLinks, socialLinks } from '@/data/nav';

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 md:grid-cols-[1.35fr_1fr_1fr_1fr] md:gap-0">
          {/* Marca */}
          <div className="md:pr-12">
            <Link href="/" className="inline-flex items-center" aria-label="Ir al inicio">
              <Image
                src="/images/logo.png"
                alt="Martina"
                width={190}
                height={92}
                className="h-auto w-40 md:w-44"
              />
            </Link>
            <p className="mt-4 max-w-xs text-lg font-bold leading-relaxed text-blue-600 md:text-xl">
              Diseño gráfico, branding, web e IA aplicada.
            </p>
          </div>

          <FooterColumn title="Navegación">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base text-primary/80 transition-colors hover:text-blue-600 md:text-lg"
              >
                {link.label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title="Servicios">
            {['Branding', 'Web', 'Redes', 'Papelería'].map((item) => (
              <span key={item} className="text-base text-primary/80 md:text-lg">
                {item}
              </span>
            ))}
          </FooterColumn>

          <FooterColumn title="Contacto">
            <a
              href="mailto:hola@martina.com"
              className="text-base text-primary/80 transition-colors hover:text-blue-600 md:text-lg"
            >
              hola@martina.com
            </a>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-primary/80 transition-colors hover:text-blue-600 md:text-lg"
                aria-label={link.label}
              >
                {link.label}
              </a>
            ))}
          </FooterColumn>
        </div>

      </div>

      <div className="border-t-2 border-blue-600 px-6 py-7 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-base font-bold text-blue-600 sm:flex-row sm:items-center sm:justify-between md:text-lg">
          <p className="flex items-center gap-5">
            <span className="text-3xl leading-none" aria-hidden="true">✶</span>
            No son ojeras, son ideas acumuladas.
          </p>
          <p>
            &copy; {new Date().getFullYear()} Martina
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-blue-600 md:border-l-2 md:px-12">
      <h2 className="border-b-2 border-blue-600 pb-3 text-base font-bold uppercase tracking-[0.22em] text-blue-600 md:text-lg">
        {title}
      </h2>
      <div className="mt-7 flex flex-col gap-5">{children}</div>
    </div>
  );
}
