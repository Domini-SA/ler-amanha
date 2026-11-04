import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { pasteVariants } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { Tape } from './Tape';

export type ClippingProps = {
  title: string;
  meta: string;
  /** Ângulo final do recorte, em graus. */
  rotate?: number;
  /** Índice para o stagger de "colar" no load; sem ele, o recorte já nasce colado. */
  pasteIndex?: number;
  /** Atraso extra (s) antes de começar a colar. */
  pasteOffset?: number;
  lifted?: boolean;
  className?: string;
  children?: ReactNode;
};

/**
 * Recorte (assinatura do 07): papel "clip", fita no topo, título em Old Standard e metadado em mono.
 * A rotação e o "colar" ficam neste elemento; o layout (mudar de pasta) é animado pelo wrapper de fora.
 */
export function Clipping({ title, meta, rotate = 0, pasteIndex, pasteOffset = 0, lifted, className, children }: ClippingProps) {
  const pastes = pasteIndex !== undefined;
  return (
    <motion.div
      className={cn(
        'relative border border-rule/70 bg-clip px-3.5 pt-4 pb-3 text-left shadow-clip transition-shadow duration-(--motion-duration-lift)',
        lifted && 'shadow-lift',
        className,
      )}
      custom={{ rotate, i: pasteIndex ?? 0, offset: pasteOffset }}
      variants={pasteVariants}
      initial={pastes ? 'hidden' : false}
      animate="shown"
      style={pastes ? undefined : { rotate }}
    >
      <Tape className="-top-2 left-1/2 -translate-x-1/2" rotate={-rotate - 2} />
      <p className="font-display text-clipping font-bold text-ink">{title}</p>
      <p className="mt-5 font-mono text-meta text-meta-text">{meta}</p>
      {children}
    </motion.div>
  );
}
