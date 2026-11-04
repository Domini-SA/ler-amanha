import { ORDER_KEY } from '@/features/checkout/api';
import { NOTION_TEMPLATE_URL, thanks } from '@/shared/content';
import { ButtonLink, Eyebrow, ShortPage, Title } from '@/shared/design-system';
import { useLocation } from '@/shared/router';

const today = () => new Intl.DateTimeFormat('pt-BR').format(new Date());

function savedOrderId(): string | undefined {
  try {
    return (JSON.parse(window.sessionStorage.getItem(ORDER_KEY) ?? '{}') as { id?: string }).id;
  } catch {
    return undefined;
  }
}

/**
 * /thanks — retorno do checkout hospedado (return_url = /thanks?ref=…).
 * Mesma regra do gta-vi: só afirma pagamento quando o provedor devolve a referência do pedido
 * (`ref` ou `session_id`); sem ela, mostra "pedido não encontrado". A liberação real da biblioteca vem do webhook.
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const paid = Boolean(ref || search.get('session_id'));
  const id = ref || search.get('id') || savedOrderId();

  return (
    <main
      id="conteudo"
      className="mx-auto min-h-[calc(100svh-7.5rem)] max-w-[90rem] px-6 pt-14 pb-24 md:px-10 md:pt-28 md:pb-40 lg:px-60"
    >
      {paid ? (
        <ShortPage>
          <Eyebrow>{thanks.eyebrow(today())}</Eyebrow>
          <Title lines={thanks.title} />
          <ShortPage.Item as="p" className="mt-4 font-mono text-meta text-meta-text">
            <span role="status">{thanks.order(id ?? 'confirmado')}</span>
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-6 max-w-[42rem] text-body-l">
            {thanks.body}
          </ShortPage.Item>
          <ShortPage.Item className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start">
            <ButtonLink href={NOTION_TEMPLATE_URL} target="_blank" rel="noopener">
              {thanks.duplicate}
            </ButtonLink>
            <ButtonLink href="/access" variant="outline">
              {thanks.library}
            </ButtonLink>
          </ShortPage.Item>
        </ShortPage>
      ) : (
        <ShortPage>
          <Eyebrow>{thanks.none.eyebrow}</Eyebrow>
          <Title lines={thanks.none.title} />
          <ShortPage.Item as="p" className="mt-6 max-w-[42rem] text-body-l">
            <span role="status">{thanks.none.body}</span>
          </ShortPage.Item>
          <ShortPage.Item className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start">
            <ButtonLink href="/access">{thanks.library}</ButtonLink>
            <ButtonLink href="/" variant="outline">
              {thanks.none.cta}
            </ButtonLink>
          </ShortPage.Item>
        </ShortPage>
      )}
    </main>
  );
}
