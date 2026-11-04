import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { delay, duration, easing } from './tokens';

/** "Nota desdobra" (spec B): altura + opacidade em 260 ms, 120 ms depois do item entrar em LIDO. */
export function Unfold({ children, animate = true, className }: { children: ReactNode; animate?: boolean; className?: string }) {
  return (
    <motion.div
      className={className}
      style={{ overflow: 'hidden' }}
      initial={animate ? { height: 0, opacity: 0 } : false}
      animate={{ height: 'auto', opacity: 1 }}
      transition={{ duration: duration.unfold, ease: easing.unfold, delay: delay.unfold }}
    >
      {children}
    </motion.div>
  );
}
