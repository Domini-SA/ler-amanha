import { AnimatePresence, LayoutGroup, motion, useReducedMotion, type PanInfo } from 'motion/react';
import { useRef, useState } from 'react';

import { tour } from '@/shared/content';
import { cn, Clipping, Folder, Note } from '@/shared/design-system';
import { Counter } from '@/shared/design-system/components/Folder';
import { closeTransition, duration, easing, moveTransition } from '@/shared/motion/tokens';
import { Unfold } from '@/shared/motion/Unfold';
import { useIsMobile } from '@/shared/motion/useMediaQuery';

import { FOLDER_LABEL, FOLDERS, INITIAL_ITEMS, metaFor, NEXT, NOTES_BASE, type Item, type Status } from './items';

type Tab = Status | 'notas';

const TABS: { id: Tab; label: string }[] = [
  { id: 'fila', label: 'Fila' },
  { id: 'lendo', label: 'Lendo' },
  { id: 'lido', label: 'Lido' },
  { id: 'notas', label: 'Notas' },
];

const initialItems = () => INITIAL_ITEMS.map((i) => ({ ...i, status: tourStatus(i.id) }));

/**
 * Tour do sistema: as 4 pastas do template. Um recorte muda de pasta arrastando (mouse, caneta ou toque no tablet)
 * ou pelo botão "Mover para…" (teclado). No mobile, as pastas viram abas e o recorte desliza para fora da aba.
 * Framer Motion: `layoutId` move o recorte entre pastas; `layout` fecha o espaço dos vizinhos.
 */
export function TourBoard() {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [pulse, setPulse] = useState<Record<Tab, number>>({ fila: 0, lendo: 0, lido: 0, notas: 0 });
  const [announce, setAnnounce] = useState('');
  const [hover, setHover] = useState<Status | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [moving, setMoving] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('fila');
  const [round, setRound] = useState(0);
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);

  const count = (s: Status) => (FOLDERS.find((f) => f.id === s)?.base ?? 0) + items.filter((i) => i.status === s).length;
  const counts: Record<Tab, number> = {
    fila: count('fila'),
    lendo: count('lendo'),
    lido: count('lido'),
    notas: NOTES_BASE + items.filter((i) => i.status === 'lido').length,
  };

  function move(id: string, to: Status) {
    const item = items.find((i) => i.id === id);
    if (!item || item.status === to) return;
    setItems((prev) => [...prev.filter((i) => i.id !== id), { ...item, status: to }]);
    if (to === 'lido') setFresh((prev) => new Set(prev).add(id));
    setPulse((p) => ({ ...p, [to]: p[to] + 1, ...(to === 'lido' ? { notas: p.notas + 1 } : {}) }));
    setAnnounce(tour.announce(item.title, FOLDER_LABEL[to]));
    setMoving(id);
    window.setTimeout(() => setMoving((m) => (m === id ? null : m)), duration.move * 1000);
  }

  function reset() {
    setItems(initialItems());
    setFresh(new Set());
    setAnnounce('');
    setRound((r) => r + 1);
  }

  function folderAt(x: number, y: number): Status | null {
    const els = root.current?.querySelectorAll<HTMLElement>('[data-folder]') ?? [];
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return el.dataset.folder as Status;
    }
    return null;
  }

  // PanInfo.point vem em coordenadas de página; o hit-test usa coordenadas da viewport.
  const toClient = (info: PanInfo) => ({ x: info.point.x - window.scrollX, y: info.point.y - window.scrollY });

  function renderClip(item: Item, index: number) {
    const to = NEXT[item.status];
    const isMoving = moving === item.id;
    const isDragging = dragging === item.id;
    return (
      <motion.div
        key={item.id}
        layoutId={item.id}
        className={cn('relative touch-pan-y', !isMobile && 'cursor-grab active:cursor-grabbing')}
        style={{ zIndex: isDragging ? 40 : isMoving ? 30 : 1 }}
        drag={!isMobile}
        dragSnapToOrigin
        dragElastic={0.9}
        dragMomentum={false}
        whileDrag={{ scale: 1.03 }}
        onDragStart={() => setDragging(item.id)}
        onDrag={(_, info) => {
          const p = toClient(info);
          setHover(folderAt(p.x, p.y));
        }}
        onDragEnd={(_, info) => {
          const p = toClient(info);
          const target = folderAt(p.x, p.y);
          setDragging(null);
          setHover(null);
          if (target && target !== item.status) move(item.id, target);
        }}
        animate={isMoving && !reduced ? { scale: [1, 1.03, 1.03, 1] } : { scale: 1 }}
        exit={isMobile ? { x: '70%', rotate: 4, opacity: 0, transition: closeTransition() } : undefined}
        transition={{ layout: isMoving ? moveTransition : closeTransition(index), ...moveTransition }}
      >
        <Clipping title={item.title} meta={metaFor(item)} rotate={item.rotate} lifted={isDragging || isMoving}>
          <button
            type="button"
            onClick={() => move(item.id, to)}
            onPointerDownCapture={(e) => e.stopPropagation()}
            className="mt-3 -mb-1 inline-flex min-h-11 items-center gap-1 font-mono text-meta font-bold text-nonphoto-text underline decoration-nonphoto decoration-2 underline-offset-4 hover:text-ink md:min-h-8"
          >
            {item.status === 'lido' ? 'Voltar para a Fila ↺' : `${tour.moveTo} ${FOLDER_LABEL[to]} →`}
          </button>
        </Clipping>
      </motion.div>
    );
  }

  const notes = items.filter((i) => i.status === 'lido').reverse();

  const renderNotes = () => (
    <AnimatePresence initial={false}>
      {notes.map((n, i) => (
        <motion.div
          key={n.id}
          layout
          exit={{ opacity: 0, height: 0, transition: { duration: duration.close, ease: easing.close } }}
          transition={{ layout: closeTransition(i) }}
        >
          <Unfold animate={fresh.has(n.id)}>
            <Note lines={n.note} title={`Nota · ${n.title}`} />
          </Unfold>
        </motion.div>
      ))}
    </AnimatePresence>
  );

  const clipsIn = (s: Status) => items.filter((i) => i.status === s).map(renderClip);

  return (
    <div className="mt-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-body-s text-meta-text">{isMobile ? tour.hintTouch : tour.hint}</p>
        <button
          type="button"
          onClick={reset}
          className="min-h-11 font-mono text-body-s font-bold text-nonphoto-text underline decoration-nonphoto decoration-2 underline-offset-4 hover:text-ink"
        >
          {tour.reset}
        </button>
      </div>

      <LayoutGroup id={`tour-${round}`}>
        <div ref={root}>
          {isMobile ? (
            <>
              <div role="tablist" aria-label="Pastas do template" className="grid grid-cols-4 gap-1">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    role="tab"
                    type="button"
                    id={`tab-${t.id}`}
                    aria-selected={tab === t.id}
                    aria-controls="tour-panel"
                    onClick={() => setTab(t.id)}
                    className={cn(
                      'eyebrow relative flex min-h-12 flex-col items-center justify-center px-1 leading-tight tracking-[0.06em] min-[400px]:flex-row min-[400px]:gap-1',
                      tab === t.id ? 'text-ink' : 'bg-kraft-light/60 text-meta-text',
                    )}
                  >
                    {tab === t.id && (
                      <motion.span layoutId="tab-bg" className="absolute inset-0 -z-0 bg-kraft" transition={moveTransition} />
                    )}
                    <span className="relative">{t.label}</span>
                    <span className="relative">
                      <Counter count={counts[t.id]} pulseKey={pulse[t.id]} />
                    </span>
                  </button>
                ))}
              </div>
              <div
                id="tour-panel"
                role="tabpanel"
                aria-labelledby={`tab-${tab}`}
                className="flex min-h-[22rem] flex-col gap-5 overflow-hidden bg-kraft-light p-4 pt-6"
              >
                {tab === 'notas' ? (
                  renderNotes()
                ) : (
                  <AnimatePresence mode="popLayout" initial={false}>
                    {clipsIn(tab)}
                  </AnimatePresence>
                )}
              </div>
            </>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {FOLDERS.map((f) => (
                <Folder
                  key={f.id}
                  folderId={f.id}
                  label={f.label}
                  count={counts[f.id]}
                  pulseKey={pulse[f.id]}
                  highlight={hover === f.id && dragging !== null}
                  bodyClassName="min-h-[26rem] gap-5 pt-6"
                >
                  {clipsIn(f.id)}
                </Folder>
              ))}
              <Folder label="Notas" count={counts.notas} pulseKey={pulse.notas} bodyClassName="min-h-[26rem] gap-4 pt-6">
                {renderNotes()}
              </Folder>
            </div>
          )}
        </div>
      </LayoutGroup>

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
      <p className="mt-8 max-w-[62rem] font-mono text-meta text-meta-text">{tour.caption}</p>
    </div>
  );
}

function tourStatus(id: string): Status {
  if (id === 'ensaio' || id === 'capitulo') return 'lendo';
  if (id === 'dormir') return 'lido';
  return 'fila';
}
