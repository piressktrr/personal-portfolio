/**
 * Dados de exemplo enquanto o backend não existe. Mesmo formato que a API vai
 * entregar (o contrato final sai do OpenAPI do backend). Textos provisórios.
 */

/** Categorias do blog, na ordem dos filtros. O nome exibido vem do i18n (blogPagina.categorias). */
export const CATEGORIAS = ['backend', 'infraestrutura', 'ia', 'banco-de-dados', 'outros'] as const
export type Categoria = (typeof CATEGORIAS)[number]

export interface PostResumo {
  slug: string
  titulo: string
  resumo: string
  categoria: Categoria
  /** De 1 a 5. */
  tags: string[]
  /** ISO 8601, horário de Brasília. */
  publicadoEm: string
  minutosLeitura: number
}

export interface MidiaPost {
  tipo: 'imagem' | 'gif'
  /** Texto alternativo, sempre obrigatório. */
  alt: string
  /** Sem endereço, aparece só o espaço reservado. */
  src?: string
}

/**
 * Pedaços do corpo do post. Não dependem de Markdown: o método de autoria ainda é
 * uma decisão futura, e trocar o formato só mexe aqui e em ConteudoPost.
 */
export type BlocoPost =
  | { tipo: 'paragrafo'; texto: string }
  | { tipo: 'titulo'; texto: string }
  | { tipo: 'lista'; itens: string[] }
  | { tipo: 'codigo'; arquivo: string; codigo: string }
  | { tipo: 'citacao'; texto: string; autor: string }
  | { tipo: 'midia'; itens: MidiaPost[]; legenda: string }

export interface PostCompleto extends PostResumo {
  conteudo: BlocoPost[]
}

const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla.'

const conteudoProvisorio: BlocoPost[] = [
  { tipo: 'paragrafo', texto: LOREM },
  { tipo: 'titulo', texto: 'Lorem ipsum' },
  { tipo: 'paragrafo', texto: LOREM },
]

/** Do mais novo para o mais antigo, como a API vai entregar. */
export const postsExemplo: PostCompleto[] = [
  {
    slug: 'docker-passa-por-cima-do-ufw',
    titulo: 'Docker passa por cima do UFW',
    resumo:
      'Como as regras do iptables do Docker ignoram o firewall da VM e o que eu fiz para fechar a porta do Postgres.',
    categoria: 'infraestrutura',
    tags: ['docker', 'ufw', 'linux'],
    publicadoEm: '2026-12-18T10:00:00-03:00',
    minutosLeitura: 4,
    conteudo: conteudoProvisorio,
  },
  {
    slug: 'duzentas-pessoas-no-mesmo-assento',
    titulo: 'Como segurei 200 pessoas brigando pelo mesmo assento',
    resumo:
      'Lock pessimista no Postgres, testes de concorrência com Testcontainers e o que deu errado no caminho.',
    categoria: 'backend',
    tags: ['go', 'postgres', 'concorrência'],
    publicadoEm: '2026-12-15T10:00:00-03:00',
    minutosLeitura: 4,
    conteudo: [
      { tipo: 'paragrafo', texto: `${LOREM} ${LOREM}` },
      { tipo: 'titulo', texto: 'O problema' },
      { tipo: 'paragrafo', texto: LOREM },
      {
        tipo: 'lista',
        itens: [
          'Duzentas requisições chegam no mesmo milissegundo.',
          'Sem lock, duas transações leem o assento como livre.',
          'As duas gravam, e o assento é vendido duas vezes.',
        ],
      },
      {
        tipo: 'codigo',
        arquivo: 'reserva.go',
        codigo: [
          'tx, _ := db.Begin(ctx)',
          'row := tx.QueryRow(ctx,',
          '  `SELECT id FROM assentos WHERE id = $1 FOR UPDATE`, id)',
          'if err := row.Scan(&a.ID); err != nil {',
          '  return ErrOcupado // 409',
          '}',
          'return tx.Commit(ctx) // 201',
        ].join('\n'),
      },
      { tipo: 'titulo', texto: 'A solução' },
      { tipo: 'paragrafo', texto: LOREM },
      {
        tipo: 'midia',
        itens: [
          { tipo: 'imagem', alt: 'Espaço reservado para uma imagem' },
          { tipo: 'gif', alt: 'Espaço reservado para um GIF' },
        ],
        legenda: 'Legenda da mídia',
      },
      {
        tipo: 'citacao',
        texto: 'Primeiro faça funcionar, depois faça certo, depois faça rápido.',
        autor: 'Kent Beck',
      },
      { tipo: 'paragrafo', texto: LOREM },
    ],
  },
  {
    slug: 'fila-limitada-e-503-em-c',
    titulo: 'Fila limitada e 503 em C',
    resumo: 'Por que um servidor HTTP precisa recusar trabalho para continuar de pé.',
    categoria: 'backend',
    tags: ['c', 'http'],
    publicadoEm: '2026-12-10T10:00:00-03:00',
    minutosLeitura: 5,
    conteudo: conteudoProvisorio,
  },
  {
    slug: 'migrations-com-golang-migrate',
    titulo: 'Migrations com golang-migrate',
    resumo: 'Versionando o banco junto com o código e rodando no deploy.',
    categoria: 'banco-de-dados',
    tags: ['go', 'postgres'],
    publicadoEm: '2026-12-02T10:00:00-03:00',
    minutosLeitura: 3,
    conteudo: conteudoProvisorio,
  },
  {
    slug: 'lorem-ipsum-dolor-sit',
    titulo: 'Lorem ipsum dolor sit',
    resumo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    categoria: 'infraestrutura',
    tags: ['nginx'],
    publicadoEm: '2026-11-28T10:00:00-03:00',
    minutosLeitura: 2,
    conteudo: conteudoProvisorio,
  },
  {
    slug: 'consectetur-adipiscing-elit',
    titulo: 'Consectetur adipiscing elit',
    resumo: 'Integer posuere erat a ante venenatis dapibus, posuere velit aliquet.',
    categoria: 'backend',
    tags: ['java', 'spring'],
    publicadoEm: '2026-11-20T10:00:00-03:00',
    minutosLeitura: 6,
    conteudo: conteudoProvisorio,
  },
  {
    slug: 'integer-posuere-erat',
    titulo: 'Integer posuere erat',
    resumo: 'Donec ullamcorper nulla non metus auctor fringilla.',
    categoria: 'ia',
    tags: ['python'],
    publicadoEm: '2026-11-12T10:00:00-03:00',
    minutosLeitura: 7,
    conteudo: conteudoProvisorio,
  },
  {
    slug: 'donec-ullamcorper-nulla',
    titulo: 'Donec ullamcorper nulla',
    resumo: 'Vestibulum id ligula porta felis euismod semper.',
    categoria: 'infraestrutura',
    tags: ['azure', 'linux'],
    publicadoEm: '2026-11-04T10:00:00-03:00',
    minutosLeitura: 5,
    conteudo: conteudoProvisorio,
  },
  {
    slug: 'vestibulum-id-ligula',
    titulo: 'Vestibulum id ligula',
    resumo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    categoria: 'backend',
    tags: ['go', 'http'],
    publicadoEm: '2026-10-28T10:00:00-03:00',
    minutosLeitura: 3,
    conteudo: conteudoProvisorio,
  },
]
