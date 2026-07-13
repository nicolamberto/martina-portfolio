import { clsx, type ClassValue } from 'clsx';

/**
 * Combina clases de Tailwind de forma inteligente,
 * resolviendo conflictos con clsx.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
