import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'outline';
  className?: string;
}

const variants = {
  default: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent',
  outline: 'border border-primary/20 text-primary',
};

export default function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
