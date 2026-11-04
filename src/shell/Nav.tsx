import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { useState } from 'react';

import { nav } from '@/shared/content';
import { ButtonLink, cn } from '@/shared/design-system';
import { Link, usePathname } from '@/shared/router';

/** Nav (07): marca em Old Standard, links, botão e dupla régua. Gruda no topo e encolhe ao rolar. */
export function Nav() {
  const path = usePathname();
  const onHome = path === '/';
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  return (
    <header className="sticky top-0 z-50 bg-newsprint">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
      >
        Pular para o conteúdo
      </a>
      <div className="mx-auto max-w-[90rem] px-6 md:px-10 lg:px-16">
        <div
          className={cn(
            'flex items-center justify-between gap-6 transition-[padding] duration-(--motion-duration-close) ease-(--motion-easing-close)',
            scrolled ? 'py-2.5' : 'py-3 md:py-6',
          )}
        >
          <Link href="/" className="font-display text-[1.375rem] font-bold md:text-[1.75rem]" aria-label="Ler Amanhã — início">
            {nav.brand}
          </Link>
          <nav aria-label="Principal" className="flex items-center gap-8">
            <ul className="hidden items-center gap-8 md:flex">
              {nav.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={onHome ? l.href : `/${l.href}`}
                    className="relative py-2 text-body-m after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-nonphoto after:transition-transform after:duration-(--motion-duration-fast) hover:after:scale-x-100"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <ButtonLink href="/checkout" className="min-h-10 px-4 py-2 text-body-m md:min-h-13 md:px-8 md:text-button">
              <span className="hidden md:inline">{nav.cta}</span>
              <span className="md:hidden">{nav.ctaShort}</span>
            </ButtonLink>
          </nav>
        </div>
        {/* Dupla régua de cabeçalho de jornal (3 px + 1 px). A de baixo vira a linha de leitura. */}
        <div aria-hidden className="h-[3px] bg-ink" />
        <div
          aria-hidden
          className={cn('relative h-px bg-ink transition-[margin] duration-(--motion-duration-close)', scrolled ? 'mt-1.5' : 'mt-2.5 md:mt-4')}
        >
          {/* Linha de leitura em azul "não-fotográfico" (decorativo) sobre a régua fina. */}
          {onHome && <motion.div className="absolute inset-x-0 -top-px h-[3px] origin-left bg-nonphoto" style={{ scaleX: progress }} />}
        </div>
      </div>
    </header>
  );
}
