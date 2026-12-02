import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

import heroImg from '@/assets/photos/mesa-cafe-jornal.jpg';
import { cta, hero, photos } from '@/shared/content';
import { ButtonLink, PhotoClip } from '@/shared/design-system';
import { easing } from '@/shared/motion/tokens';

import { HeroBoard } from '../board/HeroBoard';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: easing.move, delay },
});

/** Hero — "Salvar é fácil. Ler depois é o sistema." As linhas sobem uma a uma; a pasta flutua no scroll. */
export function Hero() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const boardY = useTransform(scrollY, [0, 1000], [0, reduced ? 0 : -70]);

  return (
    <section id="topo" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 pt-10 pb-16 md:px-10 md:pt-16 md:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,41rem)] lg:gap-10 lg:pt-20 lg:pr-11 lg:pl-20">
        <div className="lg:pt-2">
          <motion.p {...fadeUp(0)} className="eyebrow mb-3 flex flex-wrap gap-x-4 text-ink">
            {hero.eyebrow.map((e, i) => (
              <span key={e}>
                {i > 0 && <span className="mr-4 text-meta-text">·</span>}
                {e}
              </span>
            ))}
          </motion.p>

          <h1 id="hero-title" className="font-display text-display-xl font-bold">
            {hero.title.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.75, ease: easing.move, delay: 0.12 + i * 0.11 }}
                >
                  {i === 1 ? <PenMark>{line}</PenMark> : line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...fadeUp(0.45)} className="mt-8 max-w-[36rem] text-body-l text-ink">
            <span className="hidden md:inline">{hero.lead}</span>
            <span className="md:hidden">{hero.leadShort}</span>
          </motion.p>

          <motion.div {...fadeUp(0.56)} className="mt-10 md:mt-16">
            <ButtonLink href="/checkout" className="w-full sm:w-auto">
              {cta}
            </ButtonLink>
            <p className="mt-4 font-mono text-meta text-meta-text">{hero.fineprint.join(' · ')}</p>
          </motion.div>

          <motion.div {...fadeUp(0.68)} className="mt-12 max-w-[24rem] md:mt-14 lg:max-w-[22rem]">
            <PhotoClip
              src={heroImg}
              alt={photos.hero.alt}
              caption={photos.hero.caption}
              width={1024}
              height={683}
              aspect="aspect-[3/2]"
              position="object-[60%_50%]"
              rotate={1.4}
              priority
            />
          </motion.div>
        </div>

        <HeroBoard y={boardY} />
      </div>
    </section>
  );
}

/** Traço de lápis azul "não-fotográfico" sob a linha — só decorativo, desenhado no load. */
function PenMark({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        className="absolute -bottom-[0.08em] left-[-2%] h-[0.22em] w-[104%] text-nonphoto"
      >
        <motion.path
          d="M2 14 C 60 6, 130 4, 200 9 S 280 16, 298 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: easing.move, delay: 0.6 }}
        />
      </svg>
    </span>
  );
}
