/**
 * Dados de exemplo enquanto o backend não existe. Mesmo formato que a API vai
 * entregar (o contrato final sai do OpenAPI do backend). Textos provisórios.
 */
export type Categoria = 'backend' | 'infraestrutura' | 'i.a' | 'banco de dados' | 'outros'

export interface PostResumo {
  slug: string
  titulo: string
  resumo: string
  categoria: Categoria
  tags: string[]
  /** ISO 8601, horário de Brasília. */
  publicadoEm: string
  minutosLeitura: number
}

export const postsExemplo: PostResumo[] = [
  {
    slug: 'docker-passa-por-cima-do-ufw',
    titulo: 'Docker passa por cima do UFW',
    resumo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.',
    categoria: 'infraestrutura',
    tags: ['docker', 'ufw', 'linux'],
    publicadoEm: '2026-12-18T10:00:00-03:00',
    minutosLeitura: 6,
  },
  {
    slug: 'mux-do-go-1-22',
    titulo: 'O mux do Go 1.22 já basta',
    resumo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.',
    categoria: 'backend',
    tags: ['go', 'http'],
    publicadoEm: '2026-12-10T10:00:00-03:00',
    minutosLeitura: 4,
  },
  {
    slug: 'indices-que-o-postgres-ignora',
    titulo: 'Índices que o Postgres ignora',
    resumo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper.',
    categoria: 'banco de dados',
    tags: ['postgres', 'sql'],
    publicadoEm: '2026-12-02T10:00:00-03:00',
    minutosLeitura: 8,
  },
]
