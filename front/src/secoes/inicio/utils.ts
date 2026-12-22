import type { i18n as I18n } from 'i18next'

/** Locale do Intl a partir do idioma ativo. */
export function localeDe(i18n: I18n): string {
  return i18n.resolvedLanguage === 'en' ? 'en' : 'pt-BR'
}

/** Data curta (ex.: "15/12/2026" ou "12/15/2026"), sempre no fuso de São Paulo. */
export function formatarData(i18n: I18n, iso: string, opcoes: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat(localeDe(i18n), { timeZone: 'America/Sao_Paulo', ...opcoes }).format(
    new Date(`${iso}T12:00:00-03:00`),
  )
}

/** Data curta no estilo do card do GitHub: "02 out 2026" / "Oct 02 2026" sem pontos nem "de". */
export function dataCurta(i18n: I18n, iso: string, comAno = true): string {
  const partes = new Intl.DateTimeFormat(localeDe(i18n), {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: 'short',
    ...(comAno ? { year: 'numeric' } : {}),
  }).formatToParts(new Date(`${iso}T12:00:00-03:00`))
  const valor = (tipo: string) => partes.find((p) => p.type === tipo)?.value.replace('.', '') ?? ''
  const ordem = localeDe(i18n) === 'en' ? ['month', 'day', 'year'] : ['day', 'month', 'year']
  return ordem.map(valor).filter(Boolean).join(' ')
}
