import { motion, type Variants } from 'motion/react';

import audienceImg from '@/assets/photos/cafe-caderno-celular.jpg';
import howImg from '@/assets/photos/notas-caderno.jpg';
import problemImg from '@/assets/photos/pilha-jornais.jpg';
import { audience, author, contents, how, photos, problem, tour } from '@/shared/content';
import { PhotoClip, Reveal, Section, Tape } from '@/shared/design-system';
import { easing } from '@/shared/motion/tokens';

import { TourBoard } from '../board/TourBoard';

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easing.move } },
};
// A seta entra um pouco depois do passo: lê-se como "movimento".
const arrowVariants: Variants = {
  hidden: { opacity: 0, x: -14 },
  shown: { opacity: 1, x: 0, transition: { duration: 0.5, ease: easing.move, delay: 0.25 } },
};

// Posições da "pilha" bagunçada do problema (desktop): o oposto de uma fila.
const PILE = [
  { x: 4, y: 0, r: -7 },
  { x: 38, y: 14, r: 5 },
  { x: 10, y: 30, r: 3 },
  { x: 46, y: 44, r: -4 },
  { x: 0, y: 60, r: 6 },
  { x: 30, y: 76, r: -3 },
];

export function Problem() {
  return (
    <Section id="problema" eyebrow={problem.eyebrow} title={problem.title}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,46rem)_1fr] lg:items-start">
        <div>
          <Reveal as="p" i={2} className="mt-6 max-w-[46rem] text-body-l">
            {problem.body}
          </Reveal>
          <Reveal i={3} className="mt-10 max-w-[18rem]">
            <PhotoClip
              src={problemImg}
              alt={photos.problem.alt}
              caption={photos.problem.caption}
              width={683}
              height={1024}
              aspect="aspect-[4/5]"
              rotate={-1.2}
            />
          </Reveal>
        </div>
        <div aria-hidden className="relative hidden h-56 lg:block">
          {problem.pile.map((label, i) => {
            const p = PILE[i]!;
            return (
              <Reveal
                key={label}
                i={i + 2}
                className="absolute"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <span
                  className="block border border-rule bg-clip px-3 py-1.5 font-mono text-meta whitespace-nowrap text-meta-text shadow-clip"
                  style={{ rotate: `${p.r}deg` }}
                >
                  {label}
                </span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export function HowItWorks() {
  return (
    <Section id="como-funciona" eyebrow={how.eyebrow} title={how.title}>
      <motion.ol
        className="relative mt-10 grid gap-10 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-8"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } } }}
      >
        {how.steps.map((s) => (
          <motion.li key={s.title} variants={stepVariants}>
            <h3 className="flex items-baseline gap-3 font-display text-display-m font-bold">
              <motion.span aria-hidden className="inline-block" variants={arrowVariants}>
                →
              </motion.span>
              {s.title}
            </h3>
            <p className="mt-3 max-w-[16rem] text-body-m">{s.body}</p>
          </motion.li>
        ))}
      </motion.ol>
      <Reveal i={2} className="mt-14 md:mt-16">
        <PhotoClip
          src={howImg}
          alt={photos.how.alt}
          caption={photos.how.caption}
          width={1800}
          height={1200}
          aspect="aspect-[4/3] md:aspect-[21/8]"
          position="object-[50%_55%]"
          rotate={0.4}
        />
      </Reveal>
    </Section>
  );
}

export function Tour() {
  return (
    <Section id="tour" eyebrow={tour.eyebrow} title={tour.title}>
      <TourBoard />
    </Section>
  );
}

export function Contents() {
  return (
    <Section id="o-que-vem" eyebrow={contents.eyebrow} title={contents.title}>
      <ul className="mt-10 max-w-[62.5rem]">
        {contents.items.map((it, i) => (
          <Reveal
            as="li"
            key={it.title}
            i={Math.min(i, 4)}
            className="group relative grid gap-1 border-t border-rule py-7 transition-colors duration-(--motion-duration-fast) hover:bg-clip/60 md:grid-cols-[1fr_auto] md:gap-x-8 md:px-2"
          >
            <span
              aria-hidden
              className="absolute top-0 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-500 ease-(--motion-easing-move) group-hover:scale-x-100"
            />
            <h3 className="text-heading-s font-semibold">{it.title}</h3>
            <p className="eyebrow order-first text-nonphoto-text md:order-none md:text-right">{it.format}</p>
            <p className="text-body-s text-meta-text md:col-span-2">{it.body}</p>
          </Reveal>
        ))}
      </ul>
      <p className="mt-6 font-mono text-meta text-meta-text">{contents.footnote}</p>
    </Section>
  );
}

export function Audience() {
  const col = (title: string, list: string[], offset: number) => (
    <div>
      <Reveal as="h3" i={offset} className="text-heading-s font-semibold">
        {title}
      </Reveal>
      <ul className="mt-5 space-y-4">
        {list.map((l, i) => (
          <Reveal as="li" key={l} i={offset + i + 1} className="text-body-m">
            — {l}
          </Reveal>
        ))}
      </ul>
    </div>
  );
  return (
    <Section id="para-quem" eyebrow={audience.eyebrow} title={audience.title}>
      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,62.5rem)_minmax(0,20rem)] lg:items-start">
        <div className="grid gap-12 md:grid-cols-2">
          {col(audience.yesTitle, audience.yes, 1)}
          {col(audience.noTitle, audience.no, 2)}
        </div>
        <Reveal i={3} className="max-w-[24rem] lg:max-w-none">
          <PhotoClip
            src={audienceImg}
            alt={photos.audience.alt}
            caption={photos.audience.caption}
            width={1024}
            height={683}
            aspect="aspect-[4/3]"
            position="object-[55%_50%]"
            rotate={-1.6}
          />
        </Reveal>
      </div>
    </Section>
  );
}

export function Author() {
  return (
    <Section id="autor" eyebrow={author.eyebrow} title={author.name}>
      <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-10">
        <Reveal i={2} className="relative w-50 shrink-0 border border-rule bg-clip p-3 pb-4 shadow-clip [rotate:-1.5deg]">
          <Tape className="-top-2 left-1/2 -translate-x-1/2" rotate={3} />
          {/* Retrato provisório em "recorte P&B": monograma até a foto final chegar. */}
          <div aria-hidden className="paper-grain flex aspect-[4/5] items-center justify-center bg-meta-text text-clip">
            <span className="font-display text-[4rem] leading-none font-bold">{author.initials}</span>
          </div>
          <p className="mt-3 font-mono text-meta text-meta-text">{author.caption}</p>
        </Reveal>
        <div className="max-w-[37.5rem] space-y-4">
          {author.bio.map((p, i) => (
            <Reveal as="p" key={p} i={3 + i} className="text-body-l">
              {p}
            </Reveal>
          ))}
          <Reveal as="p" i={5} className="font-mono text-meta text-meta-text">
            {author.role}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
