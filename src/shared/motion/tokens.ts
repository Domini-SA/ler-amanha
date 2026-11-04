import type { Transition, Variants } from 'motion/react';

/*
 * Tokens de motion do design system "Recortes" (07) — "Arquivar".
 * Mesmos valores do Figma, em segundos, prontos para o Framer Motion.
 */
export const duration = {
  lift: 0.15,
  move: 0.45,
  close: 0.3,
  paste: 0.38,
  unfold: 0.26,
  fast: 0.14,
} as const;

export const stagger = { neighbors: 0.03, paste: 0.09 } as const;
export const delay = { unfold: 0.12 } as const;

export const easing = {
  move: [0.2, 0.7, 0.2, 1],
  close: [0.3, 0.7, 0.3, 1],
  paste: [0.3, 1.4, 0.5, 1],
  unfold: [0.2, 0.8, 0.2, 1],
  out: 'easeOut',
} as const satisfies Record<string, Transition['ease']>;

/** Recorte muda de pasta: 450 ms, saída suave. */
export const moveTransition: Transition = { duration: duration.move, ease: easing.move };

/** Vizinhos fecham o espaço: 300 ms, stagger de 30 ms. */
export const closeTransition = (index = 0): Transition => ({
  duration: duration.close,
  ease: easing.close,
  delay: index * stagger.neighbors,
});

/** Recortes "colados" no load: descem 12 px e giram até o ângulo final. */
export const pasteVariants: Variants = {
  hidden: ({ rotate = 0 }: { rotate?: number; i?: number }) => ({ opacity: 0, y: -12, rotate: rotate - 4, scale: 1.03 }),
  shown: ({ rotate = 0, i = 0, offset = 0 }: { rotate?: number; i?: number; offset?: number }) => ({
    opacity: 1,
    y: 0,
    rotate,
    scale: 1,
    transition: { duration: duration.paste, ease: easing.paste, delay: offset + i * stagger.paste },
  }),
};

/** Entrada de bloco no scroll (sobe 18 px). */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easing.move, delay: i * 0.08 },
  }),
};

/** Entrada de página (troca de rota). */
export const pageVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.35, ease: easing.move } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.18, ease: 'easeIn' } },
};

/** Sequência de entrada para telas curtas (thanks, access, 404): filhos entram em cascata. */
export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easing.move } },
};
