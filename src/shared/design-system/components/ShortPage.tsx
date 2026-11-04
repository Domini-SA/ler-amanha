import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { cascade, cascadeItem } from '@/shared/motion/tokens';

import { cn } from '../cn';

/**
 * Molde das telas curtas (thanks, access, 404, legais): rótulo azul, título Old Standard e corpo,
 * com entrada em cascata. Use <ShortPage.Item> para cada bloco que deve entrar na sequência.
 */
export function ShortPage({ children, className, stateKey }: { children: ReactNode; className?: string; stateKey?: string }) {
  return (
    <motion.div key={stateKey} variants={cascade} initial="hidden" animate="shown" className={cn('max-w-[60rem]', className)}>
      {children}
    </motion.div>
  );
}

function Item({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'p' | 'h1' }) {
  const Tag = as === 'p' ? motion.p : as === 'h1' ? motion.h1 : motion.div;
  return (
    <Tag variants={cascadeItem} className={className}>
      {children}
    </Tag>
  );
}

ShortPage.Item = Item;

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <ShortPage.Item as="p" className="eyebrow text-nonphoto-text">
      {children}
    </ShortPage.Item>
  );
}

export function Title({ lines, className }: { lines: string[] | string; className?: string }) {
  const list = Array.isArray(lines) ? lines : [lines];
  return (
    <ShortPage.Item as="h1" className={cn('mt-4 font-display text-display-l font-bold text-balance', className)}>
      {/* Quebra de linha do Figma no desktop; no mobile o texto corre livre. */}
      {list.map((l) => (
        <span key={l} className="md:block">
          {l}{' '}
        </span>
      ))}
    </ShortPage.Item>
  );
}
