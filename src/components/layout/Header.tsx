'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, whatsappHref } from '@/data/nav';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cierra el menú al hacer click en un link
  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={cn(
        'fixed top-3 left-3 right-3 z-50 rounded-2xl transition-colors duration-300',
        isScrolled
          ? 'bg-white/80 backdrop-blur-md'
          : 'bg-transparent',
      )}
    >
      <div className="mx-auto grid max-w-8xl grid-cols-2 items-center px-6 py-4 md:grid-cols-[1fr_auto_1fr] lg:px-8">
        {/* Logo / Marca */}
        <Link
          href="/"
          className="inline-flex w-fit items-center"
          aria-label="Ir al inicio"
        >
          <Image
            src="/images/logo.png"
            alt="Martina"
            width={126}
            height={60}
            priority
            className="h-auto w-24 md:w-32"
          />
        </Link>

        {/* Navegación Desktop */}
        <nav className="hidden md:flex items-center justify-center gap-20">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-semibold uppercase tracking-[0.12em] text-primary/70 transition-colors hover:text-primary lg:text-lg"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden justify-end md:flex">
          <Link
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-base font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition hover:bg-accent/90 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:text-lg"
          >
            Hablemos
          </Link>
        </div>

        {/* Botón Hamburguesa (mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-50 justify-self-end p-2 text-primary md:hidden"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menú Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex min-h-dvh flex-col items-center justify-center gap-8 bg-white/95 backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="text-3xl font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="inline-flex items-center justify-center rounded-full bg-accent px-9 py-5 text-xl font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition hover:bg-accent/90"
            >
              Hablemos
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
