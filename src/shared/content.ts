/**
 * Todo o texto do site num lugar só (pt-BR). Trocar copy = editar este arquivo.
 *
 * Itens ainda não decididos no Figma (preço, autor, reembolso, contato, prazos) estão com valores
 * FICTÍCIOS de tom final, para o site parecer pronto. Procure por "FICTÍCIO" para revisar antes de publicar.
 */

export const PRICE = 'US$ 42'; // FICTÍCIO: preço em validação
export const PRICE_CENTS = 'US$ 42.00';
export const PRODUCT = 'Ler Depois — sistema no Notion';
export const CONTACT = 'contato@leramanha.net'; // FICTÍCIO
export const REFUND_DAYS = 14; // FICTÍCIO
export const NOTION_TEMPLATE_URL = 'https://leramanha.notion.site/ler-depois'; // FICTÍCIO: link público de duplicação

export const nav = {
  brand: 'Ler Amanhã',
  links: [
    { href: '#como-funciona', label: 'Como funciona' },
    { href: '#o-que-vem', label: 'O que vem' },
    { href: '#perguntas', label: 'Perguntas' },
  ],
  cta: `Organizar · ${PRICE}`,
  ctaShort: 'Organizar',
};

export const cta = `Quero o sistema — ${PRICE}`;

export const hero = {
  eyebrow: ['Arquivo pessoal', 'Seção "Ler depois"'],
  title: ['Salvar é fácil.', 'Ler depois', 'é o sistema.'],
  lead: 'Ler Depois é um sistema pronto no Notion para a sua lista de leitura: tudo o que você salva entra numa fila com data, vira leitura de verdade e termina numa nota curta que você encontra de novo.',
  leadShort: 'Um sistema pronto no Notion: o que você salva vira fila com data, leitura e nota.',
  fineprint: ['pagamento único', 'cartão', `reembolso em ${REFUND_DAYS} dias`, 'funciona no Notion'],
};

export const problem = {
  eyebrow: 'O problema',
  title: 'Salvo em março. Lido: nunca.',
  body: 'Favoritos do navegador, "WhatsApp para mim mesmo", prints, apps de ler depois que fecham. O problema não é falta de lugar para salvar: é que nada do que foi salvo tem data, fila ou destino.',
  pile: [
    'favoritos (214)',
    'WhatsApp para mim mesmo',
    'print 2026-03-14.png',
    'aba aberta há 41 dias',
    'newsletter não lida',
    'PDF baixado 3x',
  ],
};

export const how = {
  eyebrow: 'Como funciona',
  title: 'Quatro movimentos. Quinze minutos por semana.',
  steps: [
    { title: 'Salvar', body: 'Em 5 segundos, do celular ou do computador, direto na Fila.' },
    { title: 'Dar data', body: 'Cada item ganha um dia para ser lido. Sem data, não entra.' },
    { title: 'Ler', body: 'Na semana, a fila mostra só o que é de hoje.' },
    { title: 'Anotar', body: 'Lido vira nota em 5 linhas, ligada ao que você já sabe.' },
  ],
};

export const tour = {
  eyebrow: 'Tour do sistema',
  title: 'As pastas do template, em movimento.',
  hint: 'Arraste um recorte para outra pasta — ou use o botão "mover para".',
  hintTouch: 'Toque em "mover para" para mudar o recorte de pasta.',
  moveTo: 'Mover para',
  reset: 'Recomeçar',
  announce: (title: string, folder: string) => `"${title}" movido para ${folder}.`,
  caption: 'Prévia ilustrada do template, com itens de exemplo. Notion é marca de terceiros.',
};

export const contents = {
  eyebrow: 'O que vem no pacote',
  title: 'O sistema montado — não um template vazio.',
  items: [
    {
      title: 'Template "Ler Depois"',
      body: 'Fila (com data), Lendo, Lido, Notas, Citações; visões por semana e por tipo.',
      format: 'Notion · duplicar',
    },
    {
      title: 'Guia "Do salvar ao lembrar"',
      body: '62 páginas: capturar em 5 s, regras da fila, quando apagar, nota em 5 linhas.',
      format: 'PDF + EPUB',
    },
    {
      title: '3 vídeos de setup',
      body: 'Duplicar e configurar · capturar pelo celular · ritual semanal (até 8 min cada).',
      format: 'MP4 · /access',
    },
    {
      title: 'Kit de importação',
      body: 'Modelos CSV + passo a passo para trazer favoritos e exports.',
      format: 'CSV + PDF',
    },
    { title: '3 modelos de nota', body: 'Artigo, livro e vídeo, em 5 linhas.', format: 'No template' },
    { title: 'Ritual semanal', body: 'Checklist de 15 minutos.', format: 'No template + PDF' },
    {
      title: 'Versão sem Notion',
      body: 'Planilha + PDF imprimível com a mesma lógica de fila e notas.',
      format: 'XLSX · PDF',
    },
    { title: 'Atualizações', body: 'Novas visões e modelos por 12 meses.', format: 'E-mail' },
  ],
  footnote: 'Pacote atualizado em outubro de 2026.',
};

export const audience = {
  eyebrow: 'Para quem é',
  title: 'Para quem salva muito e lê pouco.',
  yesTitle: 'É para você se...',
  yes: [
    'salva links, newsletters e vídeos toda semana',
    'perdeu o app onde guardava tudo',
    'já usa Notion ou topa criar uma conta gratuita',
    'quer notas que dá para achar depois',
  ],
  noTitle: 'Não é para você se...',
  no: [
    'não quer usar Notion (há uma versão em planilha no pacote)',
    'procura uma extensão ou app próprio',
    'quer um "segundo cérebro" completo',
  ],
};

// FICTÍCIO: autora de exemplo até a definição real.
export const author = {
  eyebrow: 'Quem montou o sistema',
  name: 'Marina Arantes',
  initials: 'MA',
  caption: 'Marina Arantes · São Paulo',
  bio: [
    'Bibliotecária de formação, trabalhou dez anos organizando acervos de redações antes de perceber que a própria lista de leitura era o arquivo mais bagunçado que conhecia.',
    'O Ler Depois nasceu do método que ela usa desde 2022: uma fila com data, um ritual de 15 minutos aos domingos e notas curtas que se ligam ao que já foi lido.',
  ],
  role: 'Autora do guia "Do salvar ao lembrar"',
};

export const pricing = {
  eyebrow: 'Preço',
  title: 'Um pagamento. Seu, no seu Notion.',
  tag: 'Pagamento único · cartão',
  includes: `Template + guia + vídeos + kit de importação · reembolso em ${REFUND_DAYS} dias`,
  guarantee: `Garantia: ${REFUND_DAYS} dias para pedir reembolso, sem perguntas. Só cartão, via 2thx; o valor em reais aparece na fatura (com o IOF do seu banco).`,
};

export const faq = {
  eyebrow: 'Perguntas',
  title: 'Perguntas frequentes',
  items: [
    {
      q: 'Preciso pagar o Notion?',
      a: 'Não. O sistema foi montado para o plano gratuito do Notion: você só precisa de uma conta.',
    },
    {
      q: 'Funciona no celular?',
      a: 'Sim. O template roda no app do Notion para iOS e Android, e salvar pelo menu "Compartilhar" leva uns 5 segundos. O vídeo 2 mostra o passo a passo.',
    },
    {
      q: 'Consigo trazer o que já salvei?',
      a: 'Sim. O kit de importação traz modelos CSV e o passo a passo para trazer favoritos do navegador e exports de apps de ler depois. Nada é migrado automaticamente: você escolhe o que entra.',
    },
    {
      q: 'Vou pagar em dólar. Tem IOF?',
      a: 'O preço é em dólar e o pagamento é só por cartão, via 2thx. O valor em reais aparece na fatura com a conversão e o IOF que o seu banco cobra em compras internacionais.',
    },
    {
      q: 'E o reembolso, se eu já duplicei o template?',
      a: `Vale do mesmo jeito: ${REFUND_DAYS} dias para pedir, sem perguntas. Basta responder o e-mail da compra ou escrever para ${CONTACT}.`,
    },
  ],
};

export const finalCta = {
  title: ['Arquive hoje.', 'Leia amanhã.'],
  body: 'Primeiro item na fila em 5 minutos.',
};

export const footer = {
  family: 'Família ler: lerbem.com · lerhoje.com',
  legal: [
    { href: '/termos', label: 'Termos' },
    { href: '/privacidade', label: 'Privacidade (LGPD)' },
    { href: '/reembolso', label: `Reembolso (${REFUND_DAYS} dias)` },
  ],
  contact: `Contato: ${CONTACT}`,
  trademark: 'Notion é marca de terceiros; sem afiliação.',
  copyright: '© 2026 Ler Amanhã · preços em USD · cartão via 2thx',
};

export const stickyBar = { price: PRICE, sub: 'funciona no Notion', cta: 'Quero o sistema' };

export const checkout = {
  eyebrow: 'Checkout seguro · 2thx',
  back: '← Voltar',
  steps: ['Sistema', 'Revisão', 'Pagamento', 'Pronto'],
  reviewTitle: '02 · Revise o pedido',
  reviewBody:
    'Você vai para o checkout hospedado e seguro (2thx · Stripe) para pagar com cartão. O processador manda o recibo para o seu e-mail; os dados do cartão nunca passam por este site.',
  continue: 'Continuar para o pagamento',
  edit: 'Voltar',
  payTitle: '03 · Pagamento',
  payBody: 'O pagamento acontece na página do provedor. Depois você volta para cá para duplicar o sistema.',
  slot: 'Checkout seguro · 2thx · Stripe',
  pay: `Pagar ${PRICE_CENTS}`,
  redirecting: 'Redirecionando…',
  order: 'Pedido',
  delivery: 'Entrega',
  deliveryValue: 'e-mail · logo após o pagamento',
  terms: ['Ao pagar você concorda com os ', 'termos de uso', ' e a ', 'política de reembolso', '.'],
  note: `Só cartão. Compras em USD podem ter IOF cobrado pelo seu banco. Reembolso em ${REFUND_DAYS} dias.`,
  error: 'Não conseguimos iniciar o pagamento. Tente de novo em instantes.',
};

export const thanks = {
  eyebrow: (date: string) => `Pedido confirmado · arquivado em ${date}`,
  title: ['Pronto. Agora,', 'duplique o sistema.'],
  body: '1. Duplique o template no seu Notion. 2. Assista ao vídeo 1 (6 min). 3. Salve o primeiro item na Fila hoje. O acesso também foi para o seu e-mail, junto com o recibo.',
  duplicate: 'Duplicar o template no Notion',
  library: 'Abrir minha biblioteca',
  queued: 'Ler Depois — o sistema',
  queuedMeta: 'salvo hoje · primeiro item',
  order: (ref: string) => `Pedido ${ref} · pagamento processado, recibo enviado por e-mail`,
  // Sem a referência devolvida pelo provedor não há como afirmar que houve pagamento (mesma regra do gta-vi).
  none: {
    eyebrow: 'Pedido não encontrado',
    title: ['Não achamos', 'esse pedido.'],
    body: 'Não encontramos um pagamento para este link. Se você acabou de pagar, confira o recibo no seu e-mail — ou abra a biblioteca com o e-mail da compra.',
    cta: 'Voltar ao início',
  },
};

export const access = {
  eyebrow: 'Sua biblioteca',
  updated: 'Sua biblioteca · atualizada em 31/10/2026',
  signIn: {
    title: ['Entre com o e-mail', 'da compra.'],
    label: 'E-mail',
    placeholder: 'voce@exemplo.com',
    submit: 'Enviar link de acesso',
    sending: 'Enviando…',
    note: 'Enviamos um link que vale por 15 minutos. Sem senha.',
    error: 'Confira o e-mail: use o mesmo da compra.',
  },
  sent: {
    title: 'Confira sua caixa de entrada.',
    body: (email: string) => `Enviamos um link de acesso para ${email}. Ele vale por 15 minutos e só funciona uma vez.`,
    resend: 'Usar outro e-mail',
    demo: 'Abrir o link de acesso (demonstração)',
    spam: 'Não chegou em 2 minutos? Procure por "Ler Amanhã" na caixa de spam ou promoções.',
  },
  expired: {
    title: 'Este link já foi lido.',
    body: 'Links de acesso valem por 15 minutos e uma única entrada. Peça um novo — leva segundos.',
    cta: 'Pedir um novo link',
  },
  pending: {
    title: 'Seu pedido está sendo arquivado.',
    body: 'O pagamento ainda está sendo confirmado pela 2thx. Costuma levar poucos minutos; avisaremos por e-mail.',
    refresh: 'Atualizar',
    checking: 'Verificando…',
    note: `Se passar de 1 hora: ${CONTACT}.`,
  },
  library: {
    title: 'Seu arquivo.',
    signOut: 'Sair',
    items: [
      {
        title: 'Template "Ler Depois"',
        body: 'Duplique no seu Notion (link atualizado em 31/10).',
        format: 'Notion · Duplicar',
      },
      { title: 'Guia "Do salvar ao lembrar"', body: 'Comece pelo capítulo 1.', format: 'PDF · EPUB' },
      { title: 'Vídeo 1 — duplicar e configurar', body: '6 min.', format: 'MP4 · Assistir' },
      { title: 'Vídeo 2 — capturar pelo celular', body: '5 min.', format: 'MP4 · Assistir' },
      { title: 'Vídeo 3 — ritual semanal', body: '7 min.', format: 'MP4 · Assistir' },
      { title: 'Kit de importação', body: 'Modelos CSV.', format: 'CSV · Baixar' },
      { title: 'Versão sem Notion', body: 'Planilha + PDF imprimível.', format: 'XLSX · PDF' },
    ],
    footnote: 'Downloads com link assinado: cada link vale por 24 horas. Atualizações chegam por e-mail.',
  },
};

export const notFound = {
  eyebrow: 'Erro 404',
  title: 'Esta página foi para a fila.',
  body: 'Volte para o começo ou abra sua biblioteca.',
  home: 'Voltar para o início',
  library: 'Minha biblioteca',
  clipTitle: 'Página não encontrada',
  clipMeta: 'salvo em: lugar nenhum · 404',
};

// FICTÍCIO: textos legais-modelo de tom final, a revisar com o jurídico antes de publicar.
export const legal: Record<
  string,
  { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] }
> = {
  '/termos': {
    eyebrow: 'Termos de uso',
    title: 'Termos de uso.',
    updated: 'Vigente desde 31 de outubro de 2026',
    sections: [
      {
        h: '1. O que você compra',
        p: 'Uma licença pessoal e vitalícia de uso do template "Ler Depois", do guia "Do salvar ao lembrar", dos vídeos de setup, do kit de importação e da versão sem Notion, além de 12 meses de atualizações.',
      },
      {
        h: '2. Uso permitido',
        p: 'Você pode duplicar o template quantas vezes quiser nas suas próprias contas e adaptá-lo à sua rotina. Não é permitido revender, redistribuir ou publicar o material, total ou parcialmente.',
      },
      {
        h: '3. Pagamento',
        p: 'O pagamento é único, em dólares americanos, processado pela 2thx apenas no cartão. Conversão e IOF são aplicados pelo banco emissor do cartão.',
      },
      {
        h: '4. Plataformas de terceiros',
        p: 'O template funciona dentro do Notion, serviço de terceiros sem afiliação com a Ler Amanhã. Mudanças de plano, preço ou recursos do Notion não são de nossa responsabilidade, mas a versão em planilha garante o acesso ao método.',
      },
      {
        h: '5. Contato',
        p: `Dúvidas sobre estes termos: ${CONTACT}. Respondemos em até 2 dias úteis.`,
      },
    ],
  },
  '/privacidade': {
    eyebrow: 'Privacidade (LGPD)',
    title: 'Seus dados, só o necessário.',
    updated: 'Vigente desde 31 de outubro de 2026',
    sections: [
      {
        h: 'O que coletamos',
        p: 'E-mail e nome informados na compra, e o identificador do pedido na 2thx. Não guardamos dados de cartão: eles ficam com o processador de pagamento.',
      },
      {
        h: 'Para que usamos',
        p: 'Para entregar o acesso, enviar atualizações do pacote e atender pedidos de suporte e reembolso. Não vendemos nem compartilhamos dados para publicidade.',
      },
      {
        h: 'Cookies e métricas',
        p: 'O site usa métricas de audiência sem cookies e sem identificação pessoal. Não há rastreadores de anúncios.',
      },
      {
        h: 'Seus direitos',
        p: `Você pode pedir acesso, correção, portabilidade ou exclusão dos seus dados a qualquer momento pelo e-mail ${CONTACT}. Atendemos em até 15 dias, conforme a LGPD.`,
      },
    ],
  },
  '/reembolso': {
    eyebrow: 'Reembolso',
    title: `${REFUND_DAYS} dias, sem perguntas.`,
    updated: 'Vigente desde 31 de outubro de 2026',
    sections: [
      {
        h: 'Como pedir',
        p: `Responda o e-mail da compra ou escreva para ${CONTACT} em até ${REFUND_DAYS} dias corridos após o pagamento. Não pedimos justificativa.`,
      },
      {
        h: 'Prazo do estorno',
        p: 'Solicitamos o estorno à 2thx em até 2 dias úteis. O valor volta para o cartão conforme o ciclo da fatura do seu banco, normalmente em uma ou duas faturas.',
      },
      {
        h: 'E o template já duplicado?',
        p: 'O reembolso vale mesmo depois de duplicar o template. Pedimos apenas que você deixe de usar o material, por confiança.',
      },
    ],
  },
};

/** Textos das fotos da home (alt + legenda dos recortes). Créditos em src/assets/photos/CREDITS.md. */
export const photos = {
  hero: {
    alt: 'Mesa de madeira com uma xícara de café, um celular, uma caneta e um jornal dobrado ao lado.',
    caption: 'salvo hoje · lido amanhã',
  },
  audience: {
    alt: 'Jornal, óculos de sol, caderno com caneta, celular e café sobre uma mesa de madeira.',
    caption: 'Links, newsletters, prints: tudo cabe na Fila.',
  },
  problem: {
    alt: 'Pilhas de jornais velhos amarrados com barbante, amarelados pelo tempo.',
    caption: 'Arquivo sem fila: tudo guardado, nada lido.',
  },
  how: {
    alt: 'Caneta preta pousada sobre um caderno espiral com páginas cheias de anotações à mão.',
    caption: 'Anotar · 5 linhas por leitura',
  },
  final: {
    alt: 'Estantes de uma biblioteca antiga, com livros encadernados em couro e uma escada de madeira.',
  },
};
