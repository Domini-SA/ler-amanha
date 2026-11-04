import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';

import { checkout, PRICE_CENTS, PRODUCT } from '@/shared/content';
import { Button, cn } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type Step = 'review' | 'pay';

/**
 * Checkout 2thx — mesmo fluxo do gta-vi: revisar o pedido → pagar na página hospedada (Dominipay / Stripe Connect)
 * → voltar em /thanks?ref=…. O cartão nunca passa por este site; o preço é definido no servidor.
 */
export function CheckoutPage() {
  const [step, setStep] = useState<Step>('review');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const ref = useMemo(() => newOrderRef(), []);
  const payRef = useRef<HTMLElement>(null);

  const next = () => {
    setStep('pay');
    requestAnimationFrame(() => payRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  // A cobrança nasce no servidor e o comprador segue para a página do provedor. Nenhuma credencial passa pelo browser.
  const pay = async () => {
    setSending(true);
    setError('');
    saveOrder(ref);
    try {
      window.location.href = await startCheckout(ref);
    } catch {
      setError(checkout.error);
      setSending(false);
    }
  };

  // Sistema ✓ · Revisão (agora → ✓) · Pagamento (depois → agora) · Pronto
  const stepState = (i: number) => {
    if (i === 0 || (i === 1 && step === 'pay')) return 'done';
    if ((i === 1 && step === 'review') || (i === 2 && step === 'pay')) return 'now';
    return 'next';
  };

  return (
    <main id="conteudo" className="mx-auto max-w-[45rem] px-5 py-10 md:py-16">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-meta-text">{checkout.eyebrow}</p>
        <Link href="/" className="min-h-11 content-center text-body-s underline underline-offset-4">
          {checkout.back}
        </Link>
      </div>
      <h1 className="sr-only">Checkout</h1>

      {/* Passos (Sistema ✓ · Revisão · Pagamento · Pronto), como no gta-vi. */}
      <ol aria-label="Etapas" className="mt-6 flex flex-wrap gap-1.5">
        {checkout.steps.map((label, i) => {
          const s = stepState(i);
          return (
            <li
              key={label}
              aria-current={s === 'now' ? 'step' : undefined}
              className={cn(
                'inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-meta transition-colors duration-(--motion-duration-fast)',
                s === 'done' && 'border-ink bg-ink text-on-ink',
                s === 'now' && 'border-ink bg-kraft text-ink',
                s === 'next' && 'border-rule text-meta-text',
              )}
            >
              <span className="tabular-nums">{s === 'done' ? '✓' : String(i + 1).padStart(2, '0')}</span>
              {label}
            </li>
          );
        })}
      </ol>

      {/* Resumo do pedido */}
      <div className="mt-5 bg-clip px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-heading-s font-semibold">{PRODUCT}</p>
          <p className="text-heading-s font-semibold whitespace-nowrap">{PRICE_CENTS}</p>
        </div>
        <p className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-meta text-meta-text">
          <span>
            {checkout.order} {ref}
          </span>
          <span>
            {checkout.delivery}: {checkout.deliveryValue}
          </span>
        </p>
      </div>

      <div className="mt-5 space-y-4">
        {/* 02 · Revisar */}
        <section
          className={cn('bg-card px-5 py-6 md:px-6', step === 'review' ? 'border-2 border-ink' : 'border border-rule')}
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-heading-m font-bold">{checkout.reviewTitle}</h2>
            {step === 'pay' && (
              <button
                type="button"
                onClick={() => setStep('review')}
                className="min-h-11 text-body-s font-semibold underline underline-offset-4"
              >
                {checkout.edit}
              </button>
            )}
          </div>
          <AnimatePresence initial={false} mode="wait">
            {step === 'review' ? (
              <motion.div
                key="review"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration.fast, ease: easing.move }}
              >
                <p className="mt-3 text-body-m">{checkout.reviewBody}</p>
                <Button type="button" onClick={next} className="mt-5 w-full sm:w-auto">
                  {checkout.continue} <span aria-hidden>→</span>
                </Button>
              </motion.div>
            ) : (
              <motion.p
                key="summary"
                className="mt-2 text-body-s text-meta-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: duration.fast }}
              >
                {checkout.order} {ref} · {PRODUCT}
              </motion.p>
            )}
          </AnimatePresence>
        </section>

        {/* 03 · Pagamento (página hospedada do provedor) */}
        <section
          ref={payRef}
          id="pagamento"
          inert={step !== 'pay'}
          className={cn(
            'scroll-mt-6 bg-card px-5 py-6 transition-opacity duration-(--motion-duration-fast) md:px-6',
            step === 'pay' ? 'border-2 border-ink' : 'border border-rule opacity-55',
          )}
        >
          <h2 className="font-display text-heading-m font-bold">{checkout.payTitle}</h2>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.fast }}
          >
            <p className="mt-3 text-body-m">{checkout.payBody}</p>
            <div
              aria-hidden
              className="mt-4 grid min-h-14 place-items-center border border-dashed border-rule bg-clip px-3 text-center font-mono text-meta text-meta-text uppercase"
            >
              {checkout.slot}
            </div>
            <Button
              type="button"
              onClick={pay}
              disabled={step !== 'pay' || sending}
              aria-busy={sending}
              className="mt-5 w-full disabled:bg-ink disabled:text-on-ink/80"
            >
              {sending ? (
                <>
                  <span aria-hidden className="size-4 animate-spin border-2 border-on-ink/30 border-t-on-ink" />
                  {checkout.redirecting}
                </>
              ) : (
                <>
                  {checkout.pay} <span aria-hidden>→</span>
                </>
              )}
            </Button>
            <p className="mt-4 text-body-s text-meta-text">
              {checkout.terms[0]}
              <Link href="/termos" className="underline underline-offset-4">
                {checkout.terms[1]}
              </Link>
              {checkout.terms[2]}
              <Link href="/reembolso" className="underline underline-offset-4">
                {checkout.terms[3]}
              </Link>
              {checkout.terms[4]}
            </p>
            <AnimatePresence>
              {error && (
                <motion.p
                  role="alert"
                  className="mt-4 border-2 border-error-text px-4 py-3 text-body-s font-semibold text-error-text"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto', x: [0, -6, 5, -3, 0] }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: easing.move, x: { duration: 0.45, delay: 0.15 } }}
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </section>
      </div>

      <p className="mt-6 text-body-s text-meta-text">{checkout.note}</p>
    </main>
  );
}
