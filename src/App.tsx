import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { legal } from '@/shared/content';
import { pageVariants } from '@/shared/motion/tokens';
import { usePathname } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

const TITLES: Record<string, string> = {
  '/checkout': 'Checkout · Ler Amanhã',
  '/thanks': 'Pedido confirmado · Ler Amanhã',
  '/access': 'Sua biblioteca · Ler Amanhã',
};
const HOME_TITLE = 'Ler Amanhã · Ler Depois, o sistema para a sua lista de leitura no Notion';

function pageFor(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/thanks') return <ThanksPage />;
  if (path === '/access') return <AccessPage />;
  if (legal[path]) return <LegalPage path={path} />;
  return <NotFoundPage />;
}

export function App() {
  const path = usePathname();

  useEffect(() => {
    document.title = TITLES[path] ?? (legal[path] ? `${legal[path].eyebrow} · Ler Amanhã` : path === '/' ? HOME_TITLE : 'Página não encontrada · Ler Amanhã');
    // Âncora vinda de outra página (/#perguntas): rola até a seção depois que a home entra.
    if (path === '/' && window.location.hash) {
      const t = window.setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 380);
      return () => window.clearTimeout(t);
    }
  }, [path]);

  return (
    // reducedMotion="user": com "reduzir movimento" no sistema, o Framer Motion troca estados sem trajeto.
    <MotionConfig reducedMotion="user">
      <Nav />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {pageFor(path)}
          {path !== '/checkout' && <Footer />}
        </motion.div>
      </AnimatePresence>
      {path === '/' && <StickyBuyBar />}
    </MotionConfig>
  );
}
