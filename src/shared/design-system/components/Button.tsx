import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

type Variant = 'primary' | 'inverse' | 'outline';

const base =
  'group relative inline-flex min-h-12 items-center justify-center gap-2 px-8 py-3.5 font-sans text-button font-semibold ' +
  'transition-[background-color,color,box-shadow,translate] duration-(--motion-duration-fast) ease-(--motion-easing-out) ' +
  'active:translate-y-px disabled:cursor-not-allowed disabled:bg-disabled-bg disabled:text-disabled-text disabled:shadow-none';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-on-ink hover:shadow-[4px_4px_0_var(--color-kraft)]',
  inverse: 'bg-on-ink text-ink hover:shadow-[4px_4px_0_var(--color-kraft)]',
  outline: 'border-2 border-ink bg-clip text-ink hover:bg-card hover:shadow-[4px_4px_0_var(--color-kraft)]',
};

/** Hover do 07: a fita aparece sobre o canto (140 ms). */
function CornerTape() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -top-2 -left-3 h-4 w-10 -rotate-12 bg-tape opacity-0 transition-opacity duration-(--motion-duration-fast) ease-(--motion-easing-out) group-hover:opacity-100 group-focus-visible:opacity-100 group-disabled:opacity-0"
    />
  );
}

type Common = { variant?: Variant; className?: string; children: ReactNode };

export function ButtonLink({
  variant = 'primary',
  className,
  children,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <Link className={cn(base, variants[variant], className)} {...rest}>
      <CornerTape />
      {children}
    </Link>
  );
}

export function Button({
  variant = 'primary',
  className,
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      <CornerTape />
      {children}
    </button>
  );
}
