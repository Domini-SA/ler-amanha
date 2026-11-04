import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react';

import { access, NOTION_TEMPLATE_URL } from '@/shared/content';
import { Button, ButtonLink, cn, Eyebrow, ShortPage, Title } from '@/shared/design-system';
import { cascade, cascadeItem, easing } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'pending' | 'library';

/**
 * /access — biblioteca do comprador (telas "access — deslogado / biblioteca / vazia").
 * Estados de demonstração por URL: ?token=demo (link mágico válido), ?token=expirado, ?pedido=pendente.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const token = search.get('token');
  const pending = search.get('pedido') === 'pendente';

  // Link mágico válido: abre a sessão e limpa o token da URL (não fica no histórico).
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? 'voce@exemplo.com');
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  useEffect(() => {
    document.title = 'Sua biblioteca · Ler Amanhã';
  }, []);

  // A sessão é relida a cada render: o link mágico ou o checkout podem tê-la acabado de gravar.
  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expirado') view = 'expired';
  else if (pending) view = 'pending';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  return (
    <main id="conteudo" className="mx-auto min-h-[calc(100svh-7.5rem)] max-w-[90rem] px-6 pt-14 pb-24 md:px-10 md:pt-24 md:pb-40">
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -6, transition: { duration: 0.16 } }}
        >
          {view === 'signIn' && <SignIn onSent={setSentTo} />}
          {view === 'sent' && sentTo && <Sent email={sentTo} onBack={() => setSentTo(null)} />}
          {view === 'expired' && <Expired />}
          {view === 'pending' && <Pending />}
          {view === 'library' && current && (
            <Library
              session={current}
              onSignOut={() => {
                clearSession();
                setSentTo(null);
                setSignedOut((n) => n + 1);
              }}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

/** Coluna estreita e centralizada das telas de entrada (frame 1440: 560 px a partir de x=440). */
function Narrow({ children }: { children: ReactNode }) {
  return <ShortPage className="mx-auto max-w-[35rem] md:pt-8">{children}</ShortPage>;
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      return;
    }
    setSending(true);
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <Narrow>
      <Eyebrow>{access.eyebrow}</Eyebrow>
      <Title lines={access.signIn.title} />
      <ShortPage.Item>
        <form noValidate onSubmit={submit} className="mt-8">
          <label htmlFor={id} className="mb-2 block text-body-s">
            {access.signIn.label}
          </label>
          <input
            id={id}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={access.signIn.placeholder}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-err` : `${id}-note`}
            disabled={sending}
            className={cn(
              'block min-h-14 w-full border bg-clip px-4 text-body-l placeholder:text-meta-text/80 focus:shadow-[0_0_0_1px_var(--color-ink)] focus:outline-none focus-visible:outline-3 focus-visible:outline-focus',
              error ? 'border-2 border-error-text' : 'border-ink',
            )}
          />
          <AnimatePresence>
            {error && (
              <motion.p
                id={`${id}-err`}
                className="mt-2 text-body-s text-error-text"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
          <Button type="submit" disabled={sending} className="mt-5 w-full disabled:bg-ink disabled:text-on-ink/80">
            {sending ? (
              <>
                <Spinner />
                {access.signIn.sending}
              </>
            ) : (
              access.signIn.submit
            )}
          </Button>
          <p id={`${id}-note`} className="mt-5 text-body-s text-meta-text">
            {access.signIn.note}
          </p>
        </form>
      </ShortPage.Item>
    </Narrow>
  );
}

function Sent({ email, onBack }: { email: string; onBack: () => void }) {
  return (
    <Narrow>
      <Eyebrow>{access.eyebrow}</Eyebrow>
      <ShortPage.Item className="mt-6">
        <Envelope />
      </ShortPage.Item>
      <Title lines={access.sent.title} />
      <ShortPage.Item as="p" className="mt-5 text-body-l" >
        <span role="status">{access.sent.body(email)}</span>
      </ShortPage.Item>
      <ShortPage.Item className="mt-8 flex flex-col gap-4">
        <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
        <Button variant="outline" onClick={onBack}>
          {access.sent.resend}
        </Button>
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-5 text-body-s text-meta-text">
        {access.sent.spam}
      </ShortPage.Item>
    </Narrow>
  );
}

function Expired() {
  return (
    <Narrow>
      <Eyebrow>{access.eyebrow}</Eyebrow>
      <Title lines={access.expired.title} />
      <ShortPage.Item as="p" className="mt-5 text-body-l">
        {access.expired.body}
      </ShortPage.Item>
      <ShortPage.Item className="mt-8">
        <ButtonLink href="/access" className="w-full">
          {access.expired.cta}
        </ButtonLink>
      </ShortPage.Item>
    </Narrow>
  );
}

function Pending() {
  const [checking, setChecking] = useState(false);
  function refresh() {
    setChecking(true);
    // Simulação: na segunda verificação o webhook do 2thx "chegou" e a biblioteca abre.
    window.setTimeout(() => {
      writeSession(readSession()?.email ?? 'voce@exemplo.com');
      navigate('/access', { replace: true });
    }, 1300);
  }
  return (
    <Narrow>
      <Eyebrow>{access.eyebrow}</Eyebrow>
      <Title lines={access.pending.title} />
      <ShortPage.Item as="p" className="mt-5 text-body-l">
        {access.pending.body}
      </ShortPage.Item>
      <ShortPage.Item className="mt-6">
        <Button variant="outline" onClick={refresh} disabled={checking} aria-busy={checking} className="w-full">
          {checking ? (
            <>
              <Spinner dark />
              {access.pending.checking}
            </>
          ) : (
            access.pending.refresh
          )}
        </Button>
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-5 text-body-s text-meta-text">
        {access.pending.note}
      </ShortPage.Item>
    </Narrow>
  );
}

function Library({ session, onSignOut }: { session: Session; onSignOut: () => void }) {
  return (
    <motion.div variants={cascade} initial="hidden" animate="shown" className="mx-auto max-w-[60rem]">
      <motion.div variants={cascadeItem} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="eyebrow text-nonphoto-text">{access.updated}</p>
        <p className="font-mono text-meta text-meta-text">
          {session.email} ·{' '}
          <button type="button" onClick={onSignOut} className="min-h-11 underline underline-offset-4 hover:text-ink">
            {access.library.signOut}
          </button>
        </p>
      </motion.div>
      <motion.h1 variants={cascadeItem} className="mt-3 font-display text-display-l font-bold">
        {access.library.title}
      </motion.h1>
      <ul className="mt-6">
        {access.library.items.map((it, i) => (
          <motion.li key={it.title} variants={cascadeItem} className="border-t border-rule">
            <a
              href={i === 0 ? NOTION_TEMPLATE_URL : `#${slug(it.title)}`}
              target={i === 0 ? '_blank' : undefined}
              rel={i === 0 ? 'noopener' : undefined}
              className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-8 transition-colors duration-(--motion-duration-fast) hover:bg-clip/60 md:px-2"
            >
              <span className="text-heading-s font-semibold">{it.title}</span>
              <span className="eyebrow row-span-2 pt-1 text-right text-nonphoto-text">
                <span className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-(--motion-duration-fast) group-hover:text-ink group-hover:decoration-nonphoto">
                  {it.format}
                </span>
                <span
                  aria-hidden
                  className="ml-1 hidden translate-x-0 transition-transform duration-(--motion-duration-fast) group-hover:translate-x-1 md:inline-block"
                >
                  →
                </span>
              </span>
              <span className="text-body-s text-meta-text">{it.body}</span>
            </a>
          </motion.li>
        ))}
      </ul>
      <motion.p variants={cascadeItem} className="border-t border-rule pt-5 font-mono text-meta text-meta-text">
        {access.library.footnote}
      </motion.p>
    </motion.div>
  );
}

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

function Spinner({ dark }: { dark?: boolean }) {
  return (
    <motion.span
      aria-hidden
      className={cn('size-4 border-2', dark ? 'border-ink/25 border-t-ink' : 'border-on-ink/30 border-t-on-ink')}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
    />
  );
}

/** Envelope que "fecha" ao confirmar o envio do link — reforça o gesto de arquivar. */
function Envelope() {
  return (
    <svg aria-hidden viewBox="0 0 96 64" className="h-16 w-24 text-ink">
      <motion.rect
        x="2"
        y="2"
        width="92"
        height="60"
        fill="var(--color-clip)"
        stroke="currentColor"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: easing.move }}
      />
      <motion.path
        d="M2 2 L48 36 L94 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease: easing.move, delay: 0.45 }}
      />
      <motion.rect
        x="62"
        y="40"
        width="26"
        height="9"
        fill="var(--color-tape)"
        initial={{ opacity: 0, rotate: -12, scale: 1.3 }}
        animate={{ opacity: 1, rotate: -6, scale: 1 }}
        transition={{ duration: 0.38, ease: easing.paste, delay: 0.9 }}
      />
    </svg>
  );
}
