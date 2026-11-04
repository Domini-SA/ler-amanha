import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { cn } from '../cn';

/** Contador da aba: pulsa uma vez quando `pulseKey` muda (um recorte chegou). */
export function Counter({ count, pulseKey = 0 }: { count: number; pulseKey?: number }) {
  return (
    <motion.span
      key={pulseKey}
      className="inline-block px-0.5"
      initial={false}
      animate={pulseKey ? { scale: [1, 1.22, 1], backgroundColor: ['#eadfa000', '#eadfa0', '#eadfa000'] } : undefined}
      transition={{ duration: 0.42, ease: 'easeOut' }}
    >
      ({count})
    </motion.span>
  );
}

/** Aba da pasta de status: kraft, rótulo em mono. */
export function FolderTab({ label, count, pulseKey }: { label: string; count?: number; pulseKey?: number }) {
  return (
    <span className="eyebrow inline-flex items-center gap-1 bg-kraft px-3 py-2 text-ink">
      {label}
      {count !== undefined && <Counter count={count} pulseKey={pulseKey} />}
    </span>
  );
}

export function Folder({
  label,
  count,
  pulseKey,
  children,
  className,
  bodyClassName,
  folderId,
  highlight,
}: {
  label: string;
  count?: number;
  pulseKey?: number;
  children?: ReactNode;
  className?: string;
  bodyClassName?: string;
  folderId?: string;
  highlight?: boolean;
}) {
  return (
    <div className={cn('flex min-w-0 flex-col', className)} data-folder={folderId}>
      <div>
        <FolderTab label={label} count={count} pulseKey={pulseKey} />
      </div>
      <div
        className={cn(
          'flex flex-1 flex-col gap-4 bg-kraft-light p-3 outline-2 -outline-offset-2 outline-transparent transition-[outline-color,background-color] duration-(--motion-duration-fast)',
          highlight && 'bg-tape/40 outline-dashed outline-ink',
          bodyClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
