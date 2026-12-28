import { RefreshCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { site } from '@/dados/site'
import { formatarData } from '@/lib/datas'

/** Nota de sincronização semanal com o GitHub (DESIGN.md, componente "Nota de sincronização"). */
export function NotaSincronizacao() {
  const { t, i18n } = useTranslation()
  const data = formatarData(i18n, site.ultimoSync, { day: '2-digit', month: '2-digit', year: 'numeric' })
  return (
    <p className="t-mono-micro flex items-center gap-2 text-texto-suave">
      <RefreshCw aria-hidden className="size-3.5 shrink-0" />
      {t('geral.sincronizacao', { data })}
    </p>
  )
}
