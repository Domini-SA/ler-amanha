# Ler Amanhã — site (Ler Depois)

Landing page, checkout e área do comprador do infoproduto "Ler Depois", na direção visual **B — Recortes**.
Fonte do design: as telas exportadas em `figma/` (estratégia, design system 07, telas 06, estados do checkout) e `figma/remanescentes/` (thanks, access, 404).

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps (bug do npm 10 com o vitest)
npm run dev        # http://localhost:5190
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/
npm run lint && npm run typecheck && npm test
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted (@fontsource: Old Standard TT, Chivo, Anonymous Pro).

## Telas

| Rota | Tela do Figma | Estados |
| --- | --- | --- |
| `/` | Home — desktop 1440 / mobile 390 | hero animado, tour interativo, FAQ, sticky buy bar (mobile) |
| `/checkout` | Checkout 2thx | revisar pedido → pagar (redireciona para a página hospedada) · redirecionando · erro ao iniciar |
| `/thanks` | thanks — desktop / mobile | `?ref=` → pedido confirmado + nº do pedido · sem `ref` → "pedido não encontrado" |
| `/access` | access — deslogado / biblioteca / vazia | entrar → link enviado → biblioteca; link expirado; pedido pendente |
| `/termos` `/privacidade` `/reembolso` | — (molde das telas curtas) | |
| qualquer outra | 404 | |

URLs de demonstração da biblioteca: `/access?token=demo` (link mágico válido), `/access?token=expirado`, `/access?pedido=pendente`.
Retorno do pagamento: `/thanks?ref=LA-DEMO`.

## Onde mexer

| O quê | Onde |
| --- | --- |
| Todo o texto do site (pt-BR) | `src/shared/content.ts` |
| Cores, tipos e breakpoints | `src/styles.css` (`@theme`) |
| Tokens de motion (durações, easings, variants) | `src/shared/motion/tokens.ts` |
| Itens de exemplo das pastas | `src/features/home/board/items.ts` |
| Componentes (Botão, Recorte, Pasta, Nota, ShortPage…) | `src/shared/design-system/components/` |

## Motion — "Arquivar" (Framer Motion)

Todos os valores vêm da tabela de tokens do 07 (`lift 150 ms`, `move 450 ms`, `close 300 ms`, `paste 380 ms`, `unfold 260 ms`…).

- **Load:** linhas do título sobem de uma máscara; recortes são "colados" (`variants` com stagger de 90 ms); o traço azul desenha com `pathLength`.
- **Hero:** depois de colar, "Ensaio sobre atenção" vai da FILA para LENDO com `layoutId` (shared layout) e o contador pulsa.
- **Tour:** `drag` com hit-test nas pastas, ou botão "Mover para…"; `layoutId` leva o recorte, `layout` fecha os vizinhos; a nota desdobra (`height: auto`) em NOTAS. No mobile, abas com indicador animado e `AnimatePresence` (o recorte sai deslizando).
- **Scroll:** `whileInView` nas seções; linha de leitura com `useScroll` + `useSpring`; parallax leve da pasta do hero; faixa final palavra por palavra.
- **Rotas:** `AnimatePresence` entre páginas; telas curtas entram em cascata.
- `MotionConfig reducedMotion="user"`: com "reduzir movimento", só troca de estado.

## Conteúdo fictício

Itens ainda não decididos (preço, autora, reembolso, contato, link do template, textos legais) estão com **valores fictícios de tom final**.
Procure por `FICTÍCIO` em `src/shared/content.ts` para revisar antes de publicar.

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

A cobrança nasce no endpoint Node `server/checkout.mjs`, que chama a API do Dominipay
(`POST /api/wallet/deposit/payment`) e devolve o `checkout_url` da página hospedada do Stripe
Connect. O browser nunca vê `token`/`secret` e nenhum dado de cartão passa pelo site.

1. `/checkout`: o comprador revisa o pedido e clica **Pay** → `POST /api/checkout` com `{ product: 'system', ref }`.
2. O servidor monta `{ token, secret, amount, method_pay: 'card', postback, return_url }` e redireciona para o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`. Sem `ref` (ou `session_id`), `/thanks` mostra "No order found".
4. O `postback` aponta para `/api/webhook`, que hoje só registra o recebimento — liberar a biblioteca (`/access`) entra ali.

```bash
cp .env.example .env   # preencha DOMINIPAY_TOKEN, DOMINIPAY_SECRET e PUBLIC_SITE_URL
npm run checkout       # sobe o endpoint em :8787 (lê o .env)
npm run dev            # /api/* é proxiado para :8787 (também no npm run preview)
```

Sem as credenciais o endpoint responde `503 not_configured` e o checkout mostra um erro genérico — nada é cobrado.
O valor é definido no servidor (`PRICES` em `server/checkout.mjs`), não no cliente: o preço enviado pelo browser
é ignorado. Ao mudar `PRICE` em `src/shared/content.ts`, atualize os dois.

Em produção, o nginx faz `location /api/ → 127.0.0.1:8787` (ver `deploy/ler-amanha.conf`) e o processo roda sob
systemd/supervisor.

