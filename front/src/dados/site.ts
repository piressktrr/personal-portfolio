/**
 * Dados fixos do site. Conteúdo provisório até o Pedro mandar o final (front/CLAUDE.md).
 * O que vier da API (projetos, posts, GitHub) não entra aqui.
 */
export const site = {
  nome: 'Pedro',
  sobrenome: 'Pires',
  papel: 'dev',
  dominio: 'pedropiress.me',
  contatos: {
    email: 'pedropires1505@gmail.com',
    github: 'https://github.com/piressktrr',
    githubRotulo: 'github.com/piressktrr',
    linkedin: 'https://www.linkedin.com/in/pedro-henrique-pires-a4925330b/',
  },
  /** Data provisória do último sync com o GitHub (sempre uma segunda); depois vem da API (RN-07). */
  ultimoSync: '2026-12-21',
} as const

/** Currículo provisório, um PDF por idioma. */
export const CURRICULO = {
  pt: '/curriculo/pedro-pires-pt.pdf',
  en: '/curriculo/pedro-pires-en.pdf',
} as const
