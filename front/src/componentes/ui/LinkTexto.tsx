import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

interface LinkTextoProps {
  para: string
  children: ReactNode
  /** Link para fora do site: mostra ↗ e abre em nova aba. */
  externo?: boolean
  className?: string
  /** Texto completo para o leitor de tela quando o visível se repete (ex.: "Ler post: <título>"). */
  rotulo?: string
}

/** Link de texto: sempre sublinhado (DESIGN.md, seção 7). */
export function LinkTexto({ para, children, externo = false, className, rotulo }: LinkTextoProps) {
  const { t } = useTranslation()
  const classes = cn(
    'area-toque inline-flex items-center gap-1 font-corpo font-semibold text-texto underline decoration-1 underline-offset-4',
    'transition-colors duration-(--movimento-rapido) ease-saida hover:text-destaque',
    className,
  )

  if (externo) {
    return (
      <a href={para} target="_blank" rel="noopener noreferrer" className={classes} aria-label={rotulo}>
        {children}
        <ArrowUpRight aria-hidden className="size-4" />
        {!rotulo && <span className="sr-only">{t('geral.abreEmNovaAba')}</span>}
      </a>
    )
  }

  return (
    <Link to={para} className={classes} aria-label={rotulo}>
      {children}
    </Link>
  )
}
