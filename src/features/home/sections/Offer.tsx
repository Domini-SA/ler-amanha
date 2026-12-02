import { AnimatePresence, motion, type Variants } from 'motion/react';
import { useId, useState } from 'react';

import shelfImg from '@/assets/photos/estante-arquivo.jpg';
import { cta, faq, finalCta, photos, PRICE, pricing } from '@/shared/content';
import { ButtonLink, Reveal, Section, Tape } from '@/shared/design-system';
import { duration, easing, pasteVariants } from '@/shared/motion/tokens';

export function Pricing() {
  return (
    <Section id="preco" eyebrow={pricing.eyebrow} title={pricing.title}>
      <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,23rem)_1fr] md:items-start md:gap-12">
        {/* Price tag: é "colado" quando entra na tela, como um recorte. */}
        <motion.div
          className="relative border border-ink bg-clip px-8 pt-10 pb-8"
          custom={{ rotate: -0.6, i: 0, offset: 0.15 }}
          variants={pasteVariants}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        >
          <Tape className="-top-2 left-6 w-20" rotate={-4} />
          <p className="font-mono text-meta tracking-[0.12em] text-meta-text uppercase">{pricing.tag}</p>
          <p className="mt-2 font-display text-price font-bold">{PRICE}</p>
          <p className="mt-5 text-body-s text-meta-text">{pricing.includes}</p>
        </motion.div>
        <Reveal i={3} className="md:pt-10">
          <ButtonLink href="/checkout" className="w-full sm:w-auto">
            {cta}
          </ButtonLink>
          <p className="mt-6 max-w-[26rem] text-body-m">{pricing.guarantee}</p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <Section id="perguntas" eyebrow={faq.eyebrow} title={faq.title}>
      <div className="mt-10 max-w-[62.5rem] border-b border-ink">
        {faq.items.map((item, i) => {
          const isOpen = open === i;
          const btn = `${base}-q${i}`;
          const panel = `${base}-a${i}`;
          return (
            <Reveal key={item.q} i={Math.min(i, 3)} className="border-t border-ink">
              <h3>
                <button
                  id={btn}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panel}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex min-h-16 w-full items-center justify-between gap-6 py-6 text-left text-heading-s font-semibold"
                >
                  <span className="underline-offset-4 group-hover:underline">{item.q}</span>
                  <motion.span
                    aria-hidden
                    className="relative size-3 shrink-0 text-nonphoto-text"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: duration.fast, ease: 'easeOut' }}
                  >
                    <span className="absolute top-1/2 left-0 h-0.5 w-3 -translate-y-1/2 bg-current" />
                    <motion.span
                      className="absolute top-0 left-1/2 h-3 w-0.5 -translate-x-1/2 bg-current"
                      animate={{ scaleY: isOpen ? 0 : 1 }}
                      transition={{ duration: duration.fast }}
                    />
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panel}
                    role="region"
                    aria-labelledby={btn}
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: duration.unfold, ease: easing.unfold }}
                  >
                    <p className="max-w-[54rem] pb-8 text-body-m text-meta-text">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

const words: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.09 } } };
const word: Variants = {
  hidden: { y: '110%' },
  shown: { y: 0, transition: { duration: 0.7, ease: easing.move } },
};
const after: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: easing.move, delay: 0.45 + i * 0.12 } }),
};

/** Faixa escura final: "Arquive hoje. Leia amanhã." — as palavras entram uma a uma. */
export function FinalCta() {
  return (
    <motion.section
      id="final"
      aria-labelledby="final-title"
      className="paper-grain relative overflow-hidden bg-ink text-on-ink"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -20% 0px' }}
    >
      {/* Foto de fundo bem apagada: estante de arquivo antigo, sob a tinta da faixa. */}
      <img
        src={shelfImg}
        alt={photos.final.alt}
        width={1024}
        height={683}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[70%_50%] opacity-25 grayscale"
      />
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-ink via-ink/80 to-ink/30" />
      <div className="relative mx-auto max-w-[90rem] px-5 py-24 md:px-10 md:py-32 lg:px-40">
        <motion.h2 id="final-title" variants={words} className="font-display text-display-xl font-bold">
          {finalCta.title.map((line) => (
            <span key={line} className="block md:inline">
              {line.split(' ').map((w) => (
                <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span variants={word} className="inline-block">
                    {w}
                  </motion.span>
                  &nbsp;
                </span>
              ))}
            </span>
          ))}
        </motion.h2>
        <motion.p variants={after} custom={0} className="mt-6 text-body-l">
          {finalCta.body}
        </motion.p>
        <motion.div variants={after} custom={1} className="mt-8">
          <ButtonLink href="/checkout" variant="inverse" className="w-full sm:w-auto">
            {cta}
          </ButtonLink>
        </motion.div>
      </div>
    </motion.section>
  );
}
