import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { site } from '@/dados/site'
import { cn } from '@/lib/cn'
import { LogoPP } from './LogoPP'

interface AssinaturaProps {
  className?: string
  /** Link para o início (no menu). No rodapé fica só a marca. */
  comLink?: boolean
}

/** Marca/Assinatura: logo PP + PEDRO (display) + Pires (serif itálico) + / dev (mono). */
export function Assinatura({ className, comLink = false }: AssinaturaProps) {
  const { t } = useTranslation()
  const conteudo = (
    <>
      <LogoPP className="h-8 md:h-10" />
      <span className="flex items-baseline gap-2">
        <span className="font-display text-[1.75rem] leading-none uppercase md:text-[2.25rem]">{site.nome}</span>{' '}
        <span className="font-serif text-[1.5rem] leading-none text-destaque italic md:text-[1.875rem]">
          {site.sobrenome}
        </span>{' '}
        <span className="t-mono-micro text-texto-suave">/ {site.papel}</span>
      </span>
    </>
  )

  const classes = cn('inline-flex items-center gap-3 text-texto', className)
  if (!comLink) return <span className={classes}>{conteudo}</span>
  return (
    <Link to="/" className={cn(classes, 'area-toque')}>
      {conteudo}
      <span className="sr-only">, {t('geral.inicio')}</span>
    </Link>
  )
}
