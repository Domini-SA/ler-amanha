import { motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';

import { revealVariants } from '@/shared/motion/tokens';

const tags = {
  div: motion.div,
  p: motion.p,
  h2: motion.h2,
  h3: motion.h3,
  li: motion.li,
  ul: motion.ul,
  span: motion.span,
};

/** Entra no scroll (Framer Motion `whileInView`, uma vez): sobe 18 px e aparece. `i` escalona irmãos. */
export function Reveal({
  as = 'div',
  i = 0,
  className,
  children,
  id,
  style,
}: {
  as?: keyof typeof tags;
  i?: number;
  className?: string;
  children: ReactNode;
  id?: string;
  style?: CSSProperties;
}) {
  const Tag = tags[as];
  return (
    <Tag
      id={id}
      className={className}
      style={style}
      custom={i}
      variants={revealVariants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    >
      {children}
    </Tag>
  );
}
