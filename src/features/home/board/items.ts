// Itens de exemplo do sistema — títulos inventados, sem dados pessoais (regra do 05).

export type Status = 'fila' | 'lendo' | 'lido';

export type Item = {
  id: string;
  title: string;
  length: string;
  saved: string;
  status: Status;
  rotate: number;
  note: string[];
};

export const FOLDERS: { id: Status; label: string; base: number }[] = [
  // `base` = itens que existem na pasta mas não aparecem na prévia (o contador do Figma mostra 12, 2…).
  { id: 'fila', label: 'Fila', base: 9 },
  { id: 'lendo', label: 'Lendo', base: 0 },
  { id: 'lido', label: 'Lido + nota', base: 0 },
];

export const NOTES_BASE = 37;

export const NEXT: Record<Status, Status> = { fila: 'lendo', lendo: 'lido', lido: 'fila' };

export const FOLDER_LABEL: Record<Status, string> = { fila: 'Fila', lendo: 'Lendo', lido: 'Lido' };

export function metaFor(item: Item) {
  switch (item.status) {
    case 'fila':
      return `salvo ${item.saved} · ${item.length}`;
    case 'lendo':
      return `amanhã 07:30 · ${item.length}`;
    case 'lido':
      return `lido hoje · ${item.length}`;
  }
}

export const INITIAL_ITEMS: Item[] = [
  {
    id: 'newsletter',
    title: 'Newsletter de domingo',
    length: '6 min',
    saved: '26/10',
    status: 'fila',
    rotate: 1.2,
    note: ['Três links valem a semana.', 'O resto pode sair.', 'Ler no domingo à noite.', '→ ligar com "ritual".'],
  },
  {
    id: 'video',
    title: 'Vídeo: como o papel é feito',
    length: '12 min',
    saved: '22/10',
    status: 'fila',
    rotate: -1.4,
    note: ['Fibra curta rasga fácil.', 'Kraft = fibra longa.', 'Polpa, prensa, seca.', '→ ligar com "arquivo".'],
  },
  {
    id: 'relatorio',
    title: 'Relatório anual (PDF)',
    length: '40 p.',
    saved: '19/10',
    status: 'fila',
    rotate: 0.8,
    note: ['Só a pág. 12 importa.', 'Receita caiu 4%.', 'Ler resumo, não tudo.', '→ ligar com "trabalho".'],
  },
  {
    id: 'ensaio',
    title: 'Ensaio sobre atenção',
    length: '14 min',
    saved: '18/10',
    status: 'fila',
    rotate: -2.2,
    note: ['Atenção é escolha, não dom.', 'Uma aba por vez.', 'Ler com lápis na mão.', 'Pausa a cada 25 min.', '→ ligar com "foco".'],
  },
  {
    id: 'capitulo',
    title: 'Capítulo 3, Dom Casmurro',
    length: '20 min',
    saved: '15/10',
    status: 'lendo',
    rotate: -0.6,
    note: ['Bentinho narra de longe.', 'Memória ≠ verdade.', 'Reler a cena do muro.', '→ ligar com "narrador".'],
  },
  {
    id: 'dormir',
    title: 'Como dormir melhor',
    length: '9 min',
    saved: '20/10',
    status: 'lido',
    rotate: 1,
    note: ['Dormir é treino de memória.', 'Mesma hora > mais horas.', 'Tela fora 30 min antes.', 'Testar por 2 semanas.', '→ ligar com "atenção".'],
  },
];
