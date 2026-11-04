import { LayoutGroup, motion, useReducedMotion, type MotionValue } from 'motion/react';
import { useEffect, useState } from 'react';

import { Clipping, FolderTab, Note } from '@/shared/design-system';
import { closeTransition, duration, moveTransition, stagger } from '@/shared/motion/tokens';
import { useIsMobile } from '@/shared/motion/useMediaQuery';

import { FOLDERS, INITIAL_ITEMS, metaFor, type Item } from './items';

/** Os 6 recortes terminam de "colar" (~0,9 s) e, 700 ms depois (protótipo K1 → K2), o "Ensaio" anda. */
const MOVE_AFTER_MS = (INITIAL_ITEMS.length * stagger.paste + duration.paste) * 1000 + 700;

/**
 * Pastas do hero — assinatura da direção (≤ 1,2 s).
 * No load os recortes são colados um a um; depois "Ensaio sobre atenção" sai da FILA e assenta em LENDO
 * (layoutId do Framer Motion: o mesmo recorte troca de pasta animando a posição).
 */
export function HeroBoard({ y }: { y: MotionValue<number> }) {
  const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);
  const [moving, setMoving] = useState(false);
  const [pulse, setPulse] = useState(0);
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (isMobile) return;
    const t = window.setTimeout(
      () => {
        setMoving(true);
        setItems((prev) => {
          const ensaio = prev.find((i) => i.id === 'ensaio');
          return ensaio ? [...prev.filter((i) => i.id !== 'ensaio'), { ...ensaio, status: 'lendo' as const }] : prev;
        });
        setPulse(1);
        window.setTimeout(() => setMoving(false), duration.move * 1000);
      },
      reduced ? 0 : MOVE_AFTER_MS,
    );
    return () => window.clearTimeout(t);
  }, [isMobile, reduced]);

  const count = (s: Item['status']) =>
    (FOLDERS.find((f) => f.id === s)?.base ?? 0) + items.filter((i) => i.status === s).length;
  const dormir = items.find((i) => i.id === 'dormir');

  if (isMobile) {
    // Mobile 390: a fila mostra o recorte mais novo no topo ("salvo hoje") e o contador da tela (12).
    const fila = ['ensaio', 'newsletter', 'video'].map((id) => INITIAL_ITEMS.find((i) => i.id === id)!);
    return (
      <div aria-hidden className="bg-kraft-light">
        <div className="flex">
          <span className="eyebrow flex-1 bg-kraft px-3 py-2.5">Fila (12)</span>
          <span className="eyebrow flex-1 px-3 py-2.5 text-meta-text">Lendo</span>
          <span className="eyebrow flex-1 px-3 py-2.5 text-meta-text">Lido</span>
        </div>
        <div className="flex flex-col gap-4 p-3 pt-5">
          {fila.map((item, i) => (
            <Clipping
              key={item.id}
              title={item.title}
              meta={item.id === 'ensaio' ? `salvo hoje · ${item.length}` : metaFor(item)}
              rotate={item.rotate * 0.4}
              pasteIndex={i}
              pasteOffset={0.3}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div aria-hidden className="relative" style={{ y }}>
      <div className="grid grid-cols-3">
        {FOLDERS.map((f, col) => (
          <div key={f.id} className={col === 0 ? '' : 'pl-[8%]'}>
            <FolderTab label={f.label} count={f.id === 'lido' ? undefined : count(f.id)} pulseKey={f.id === 'lendo' ? pulse : 0} />
          </div>
        ))}
      </div>
      <LayoutGroup id="hero">
        <div className="grid min-h-[38rem] grid-cols-3 gap-4 bg-kraft-light p-3 pt-6 lg:min-h-[41rem]">
          {FOLDERS.map((f) => (
            <div key={f.id} className="flex flex-col gap-4">
              {items
                .filter((i) => i.status === f.id)
                .map((item, idx) => {
                  const isMoving = moving && item.id === 'ensaio';
                  return (
                    <motion.div
                      key={item.id}
                      layoutId={item.id}
                      className="relative"
                      style={{ zIndex: isMoving ? 30 : 1 }}
                      animate={isMoving ? { scale: [1, 1.03, 1.03, 1] } : { scale: 1 }}
                      transition={{ layout: isMoving ? moveTransition : closeTransition(idx), ...moveTransition }}
                    >
                      <Clipping
                        title={item.title}
                        meta={item.id === 'ensaio' && item.status === 'lendo' ? 'fila → lendo · 14 min' : metaFor(item)}
                        rotate={item.rotate}
                        // Ao trocar de pasta o recorte remonta: não deve ser "colado" de novo.
                        pasteIndex={item.id === 'ensaio' && item.status === 'lendo' ? undefined : INITIAL_ITEMS.findIndex((x) => x.id === item.id)}
                        lifted={isMoving}
                      />
                    </motion.div>
                  );
                })}
              {f.id === 'lido' && dormir && (
                <motion.div
                  className="translate-x-2"
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.paste, delay: 6 * stagger.paste, ease: 'easeOut' }}
                >
                  <Note lines={dormir.note} />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </LayoutGroup>
    </motion.div>
  );
}
