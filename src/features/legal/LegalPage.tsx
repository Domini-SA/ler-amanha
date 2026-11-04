import { motion } from 'motion/react';

import { legal } from '@/shared/content';
import { Eyebrow, ShortPage, Title } from '@/shared/design-system';
import { cascadeItem } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/** Termos, Privacidade e Reembolso — mesmo molde das telas curtas, com seções numeradas por régua. */
export function LegalPage({ path }: { path: string }) {
  const doc = legal[path]!;
  const others = Object.entries(legal).filter(([p]) => p !== path);
  return (
    <main id="conteudo" className="mx-auto min-h-[calc(100svh-7.5rem)] max-w-[90rem] px-6 pt-14 pb-24 md:px-10 md:pt-24 md:pb-32 lg:px-60">
      <ShortPage stateKey={path}>
        <Eyebrow>{doc.eyebrow}</Eyebrow>
        <Title lines={doc.title} />
        <ShortPage.Item as="p" className="mt-4 font-mono text-meta text-meta-text">
          {doc.updated}
        </ShortPage.Item>
        <div className="mt-10 max-w-[46rem]">
          {doc.sections.map((s) => (
            <motion.section key={s.h} variants={cascadeItem} className="border-t border-rule py-7">
              <h2 className="text-heading-s font-semibold">{s.h}</h2>
              <p className="mt-2 text-body-m text-meta-text">{s.p}</p>
            </motion.section>
          ))}
        </div>
        <ShortPage.Item className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink pt-6 text-body-s">
          {others.map(([p, d]) => (
            <Link key={p} href={p} className="min-h-11 content-center underline underline-offset-4 hover:text-nonphoto-text">
              {d.eyebrow} →
            </Link>
          ))}
        </ShortPage.Item>
      </ShortPage>
    </main>
  );
}
