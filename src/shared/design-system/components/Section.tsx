import type { ReactNode } from 'react';

import { cn } from '../cn';
import { Reveal } from './Reveal';

/** Seção da home: régua de 1 px no topo, rótulo azul "nonphoto" e título em Old Standard. */
export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('border-t border-ink', className)}>
      <div className="mx-auto max-w-[90rem] px-5 py-20 md:px-10 md:py-28 lg:px-40">
        <Reveal as="p" className="eyebrow mb-4 text-nonphoto-text">
          {eyebrow}
        </Reveal>
        <Reveal as="h2" i={1} id={`${id}-title`} className="max-w-[58rem] font-display text-display-l font-bold text-balance">
          {title}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
