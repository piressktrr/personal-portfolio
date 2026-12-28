/**
 * Seções da página longa, na ordem do menu 01 → 09 (front/CLAUDE.md, "Página principal").
 * O id vira a âncora (/#projetos) e a chave dos textos em i18n (secoes.<id>).
 */
export const SECOES = [
  'sobre',
  'stack',
  'projetos',
  'formacao',
  'experiencia',
  'principios',
  'github',
  'infraestrutura',
  'contato',
] as const

export type IdSecao = (typeof SECOES)[number]

export function numeroSecao(id: IdSecao): string {
  return String(SECOES.indexOf(id) + 1).padStart(2, '0')
}
