'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface ProjectCarouselProps {
  images: string[];
  title: string;
}

export default function ProjectCarousel({ images, title }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const hasImages = images.length > 0;

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  }, [images.length]);

  const goToNext = useCallback(() => {
    setActiveIndex((current) =>
      current === images.length - 1 ? 0 : current + 1,
    );
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
      if (event.key === 'ArrowLeft') goToPrevious();
      if (event.key === 'ArrowRight') goToNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNext, goToPrevious, isOpen]);

  if (!hasImages) return null;

  return (
    <section className="bg-white px-4 pb-16 md:px-8 md:pb-24">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[1.75rem]">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group block w-full cursor-zoom-in overflow-hidden rounded-[1.75rem] bg-primary/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4"
          aria-label={`Abrir carrusel de ${title}`}
        >
          <Image
            src={images[activeIndex]}
            alt={`${title} — imagen ${activeIndex + 1}`}
            width={1800}
            height={1100}
            quality={95}
            priority={activeIndex === 0}
            sizes="100vw"
            className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          />
        </button>

        {images.length > 1 && (
          <>
            <CarouselButton direction="left" onClick={goToPrevious} />
            <CarouselButton direction="right" onClick={goToNext} />
          </>
        )}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-8">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute right-5 top-5 z-10 rounded-full bg-white p-3 text-primary transition hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Cerrar carrusel"
          >
            <X size={24} />
          </button>

          {images.length > 1 && (
            <>
              <CarouselButton direction="left" onClick={goToPrevious} isLightbox />
              <CarouselButton direction="right" onClick={goToNext} isLightbox />
            </>
          )}

          <Image
            src={images[activeIndex]}
            alt={`${title} — imagen ampliada ${activeIndex + 1}`}
            width={2000}
            height={1300}
            quality={100}
            sizes="100vw"
            className="max-h-[88dvh] w-auto max-w-full object-contain"
          />
        </div>
      )}
    </section>
  );
}

function CarouselButton({
  direction,
  onClick,
  isLightbox = false,
}: {
  direction: 'left' | 'right';
  onClick: () => void;
  isLightbox?: boolean;
}) {
  const Icon = direction === 'left' ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      className={
        direction === 'left'
          ? `absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full ${isLightbox ? 'bg-white text-primary' : 'bg-white/85 text-primary'} p-3 shadow-sm transition hover:bg-white md:left-6`
          : `absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full ${isLightbox ? 'bg-white text-primary' : 'bg-white/85 text-primary'} p-3 shadow-sm transition hover:bg-white md:right-6`
      }
      aria-label={direction === 'left' ? 'Imagen anterior' : 'Imagen siguiente'}
    >
      <Icon size={28} />
    </button>
  );
}
