import { motion } from 'motion/react';

import { notFound } from '@/shared/content';
import { ButtonLink, Clipping, Eyebrow, ShortPage, Title } from '@/shared/design-system';
import { easing } from '@/shared/motion/tokens';

/** 404 (tela "404"): "Esta página foi para a fila." + recorte solto, que cai e balança ao entrar. */
export function NotFoundPage() {
  return (
    <main
      id="conteudo"
      className="mx-auto grid min-h-[calc(100svh-7.5rem)] max-w-[90rem] content-start gap-14 px-6 pt-14 pb-24 md:px-10 md:pt-32 md:pb-40 lg:grid-cols-[1fr_auto] lg:gap-20 lg:pr-60 lg:pl-40"
    >
      <ShortPage>
        <Eyebrow>{notFound.eyebrow}</Eyebrow>
        <Title lines={['Esta página foi', 'para a fila.']} className="text-display-xl" />
        <ShortPage.Item as="p" className="mt-6 text-body-l">
          {notFound.body}
        </ShortPage.Item>
        <ShortPage.Item className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start">
          <ButtonLink href="/">{notFound.home}</ButtonLink>
          <ButtonLink href="/access" variant="outline">
            {notFound.library}
          </ButtonLink>
        </ShortPage.Item>
      </ShortPage>

      <motion.div
        aria-hidden
        className="w-full max-w-76 justify-self-center lg:-mt-6 lg:justify-self-auto"
        initial={{ opacity: 0, y: -90, rotate: -14 }}
        animate={{ opacity: 1, y: 0, rotate: [-14, 9, 3, 5] }}
        transition={{ duration: 1.1, ease: easing.move, delay: 0.35, rotate: { duration: 1.4, delay: 0.35 } }}
        whileHover={{ rotate: 2, y: -4, transition: { duration: 0.3 } }}
      >
        <Clipping title={notFound.clipTitle} meta={notFound.clipMeta} className="shadow-lift" />
      </motion.div>
    </main>
  );
}
