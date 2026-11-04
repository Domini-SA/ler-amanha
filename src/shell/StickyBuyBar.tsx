import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { closeTransition } from '@/shared/motion/tokens';

/**
 * Sticky buy bar (07, mobile): aparece quando o hero sai da tela e some quando o preço
 * ou a faixa final estão visíveis — nunca dois botões de compra ao mesmo tempo.
 */
export function StickyBuyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
      setShow(![...visible.values()].some(Boolean));
    });
    ['topo', 'preco', 'final'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      visible.set(id, true);
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-clip px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={closeTransition()}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-heading-m font-bold">{stickyBar.price}</p>
              <p className="font-mono text-meta text-meta-text">{stickyBar.sub}</p>
            </div>
            <ButtonLink href="/checkout" className="px-5">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
