import type { IdLogo } from '@/componentes/logos/caminhos-logos'
import type { Status } from '@/componentes/ui/BadgeStatus'

/**
 * Dados de exemplo da página principal (front/CLAUDE.md: conteúdo provisório).
 * Os textos ficam em i18n (inicio.*), aqui só o que não muda com o idioma.
 * Projetos e números do GitHub depois vêm da API (RN-07, RN-08).
 */

/** Caminhos do currículo provisório, um por idioma (combinado com a frente telas-paginas). */
export const CURRICULO = {
  pt: '/curriculo/pedro-pires-pt.pdf',
  en: '/curriculo/pedro-pires-en.pdf',
} as const

export interface ItemStack {
  nome: string
  logo: IdLogo
}

/** Stack em pastas, como no terminal do Figma (ls ~/stack/<pasta>). */
export const STACK: { pasta: string; itens: ItemStack[] }[] = [
  {
    pasta: 'linguagens',
    itens: [
      { nome: 'java', logo: 'java' },
      { nome: 'python', logo: 'python' },
      { nome: 'go', logo: 'go' },
    ],
  },
  {
    pasta: 'backend',
    itens: [
      { nome: 'spring-framework', logo: 'springframework' },
      { nome: 'spring-boot', logo: 'springboot' },
      { nome: 'spring-data-jpa', logo: 'springdata' },
      { nome: 'spring-security', logo: 'springsecurity' },
      { nome: 'spring-actuator', logo: 'springboot' },
    ],
  },
  {
    pasta: 'dados',
    itens: [
      { nome: 'postgres', logo: 'postgresql' },
      { nome: 'redis', logo: 'redis' },
      { nome: 'mysql', logo: 'mysql' },
      { nome: 'sql-server', logo: 'sqlserver' },
      { nome: 'flyway', logo: 'flyway' },
    ],
  },
  {
    pasta: 'infra',
    itens: [
      { nome: 'nginx', logo: 'nginx' },
      { nome: 'azure', logo: 'azure' },
      { nome: 'docker', logo: 'docker' },
      { nome: 'github-actions', logo: 'githubactions' },
    ],
  },
  {
    pasta: 'testes',
    itens: [{ nome: 'testcontainers', logo: 'testcontainers' }],
  },
]

export type IdProjeto = 'bilheteria' | 'servidor-fila' | 'portfolio'

export interface ProjetoExemplo {
  id: IdProjeto
  numero: number
  ano: number
  status: Status
  progresso: number
  /** A primeira é a tecnologia principal (tag preenchida). */
  tags: string[]
  repositorio: string
  /** Projetos com simulação: a frente "demos" entrega o componente; aqui só o espaço. */
  demo?: 'bilheteria' | 'servidor-fila'
}

export const PROJETOS: ProjetoExemplo[] = [
  {
    id: 'bilheteria',
    numero: 2,
    ano: 2026,
    status: 'em-andamento',
    progresso: 72,
    tags: ['go', 'postgresql', 'docker', 'k6'],
    repositorio: 'https://github.com/piressktrr',
    demo: 'bilheteria',
  },
  {
    id: 'servidor-fila',
    numero: 3,
    ano: 2026,
    status: 'concluido',
    progresso: 100,
    tags: ['c', 'sockets', 'pthreads', 'k6'],
    repositorio: 'https://github.com/piressktrr',
    demo: 'servidor-fila',
  },
  {
    id: 'portfolio',
    numero: 1,
    ano: 2026,
    status: 'em-andamento',
    progresso: 72,
    tags: ['go', 'postgresql', 'nginx', 'azure'],
    repositorio: 'https://github.com/piressktrr/personal-portfolio',
  },
]

/** Itens da linha do tempo; título, instituição e texto vêm de i18n pela chave. */
export const FORMACAO = [
  { chave: 'graduacao', periodo: '2023 — 2027' },
  { chave: 'curso', periodo: '2025' },
  { chave: 'certificacao', periodo: '2026' },
] as const

export const EXPERIENCIA = [
  { chave: 'extensao1', periodo: '2024 — 2025' },
  { chave: 'extensao2', periodo: '2025 — atual' },
] as const

export const PRINCIPIOS = ['um', 'dois', 'tres'] as const

/** Números do card do GitHub (provisórios; a API calcula: back/CLAUDE.md). */
export const GITHUB = {
  usuario: 'piressktrr',
  contribuicoes: 412,
  ultimoPush: { dias: 2, repositorio: 'personal-portfolio · main' },
  diasAtivos: 148,
  repositoriosPublicos: 12,
  fixados: 3,
  maiorSequencia: { dias: 21, inicio: '2026-10-02', fim: '2026-10-22' },
  sequenciaAtual: { dias: 5, desde: '2026-12-15' },
  melhorDia: { dia: 2, porcentagem: 27 },
  recorde: { commits: 23, data: '2026-11-03' },
  linguagem: { nome: 'Go', porcentagem: 46 },
} as const

/**
 * Grade de 53 semanas × 7 dias com níveis 0–4. Gerada com semente fixa,
 * para o desenho não mudar a cada carregamento (e não dar diferença no SSR/hidratação).
 */
export const HEATMAP: number[][] = (() => {
  let semente = 20261222
  const aleatorio = () => {
    semente = (semente * 1103515245 + 12345) % 2147483648
    return semente / 2147483648
  }
  return Array.from({ length: 53 }, () =>
    Array.from({ length: 7 }, () => {
      const r = aleatorio()
      if (r < 0.42) return 0
      if (r < 0.66) return 1
      if (r < 0.82) return 2
      if (r < 0.93) return 3
      return 4
    }),
  )
})()

export type EstadoNo = 'inativo' | 'ativo' | 'concluido'

/** Caminho do deploy: 7 nós, o último é quem visita (front/CLAUDE.md, "Infraestrutura"). */
export type ChaveNo = 'push' | 'actions' | 'ghcr' | 'vm' | 'nginx' | 'app' | 'voce'

export const NOS_DEPLOY: { chave: ChaveNo; logo: IdLogo | 'voce' }[] = [
  { chave: 'push', logo: 'git' },
  { chave: 'actions', logo: 'githubactions' },
  { chave: 'ghcr', logo: 'docker' },
  { chave: 'vm', logo: 'azure' },
  { chave: 'nginx', logo: 'nginx' },
  { chave: 'app', logo: 'go' },
  { chave: 'voce', logo: 'voce' },
]

export const LIGHTHOUSE = [
  { chave: 'desempenho', nota: 98 },
  { chave: 'acessibilidade', nota: 100 },
  { chave: 'boasPraticas', nota: 100 },
  { chave: 'seo', nota: 100 },
] as const
