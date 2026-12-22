import { useTranslation } from 'react-i18next'

const LOCAL = { pt: 'pt-BR', en: 'en-GB' } as const

/** "18 dez 2026" / "18 Dec 2026", sempre no horário de Brasília. */
export function formatarData(iso: string, idioma: string): string {
  const partes = new Intl.DateTimeFormat(idioma === 'en' ? LOCAL.en : LOCAL.pt, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'America/Sao_Paulo',
  }).formatToParts(new Date(iso))
  const valor = (tipo: Intl.DateTimeFormatPartTypes) => partes.find((p) => p.type === tipo)?.value ?? ''
  return `${valor('day')} ${valor('month').replace('.', '')} ${valor('year')}`
}

export function useFormatarData() {
  const { i18n } = useTranslation()
  return (iso: string) => formatarData(iso, i18n.language)
}
