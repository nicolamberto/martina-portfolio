import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
  background?: 'white' | 'light' | 'accent';
}

const backgrounds = {
  white: 'bg-white',
  light: 'bg-primary/5',
  accent: 'bg-accent/5',
};

export default function SectionWrapper({
  children,
  id,
  className,
  background = 'white',
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        'w-full py-20 md:py-28 lg:py-32',
        backgrounds[background],
        className,
      )}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">{children}</div>
    </section>
  );
}
