import { cn } from '../cn';

/** Pedaço de fita adesiva (color/tape), levemente translúcido e torto. */
export function Tape({ className, rotate = -3 }: { className?: string; rotate?: number }) {
  return (
    <span
      aria-hidden
      className={cn('pointer-events-none absolute block h-4 w-14 bg-tape/90 mix-blend-multiply', className)}
      style={{ rotate: `${rotate}deg` }}
    />
  );
}
