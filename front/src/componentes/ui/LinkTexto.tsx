import { ArrowUpRight } from 'lucide-react'
import { Children, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import { TextoDecodificado, useDecodificar } from '@/movimento'

interface LinkTextoProps {
  para: string
  children: ReactNode
  /** Link para fora do site: mostra ↗ e abre em nova aba. */
  externo?: boolean
  className?: string
  /** Texto completo para o leitor de tela quando o visível se repete (ex.: "Ler post: <título>"). */
  rotulo?: string
}

/** Link de texto: sempre sublinhado, decodifica com o mouse em cima ou no foco (DESIGN.md, seções 5 e 7). */
export function LinkTexto({ para, children, externo = false, className, rotulo }: LinkTextoProps) {
  const { t } = useTranslation()
  const { eventos, controle } = useDecodificar()
  const conteudo = Children.map(children, (parte) =>
    typeof parte === 'string' && parte.trim() ? <TextoDecodificado texto={parte} controle={controle} /> : parte,
  )
  // E-mail abre o programa de e-mail, não uma aba.
  const novaAba = !para.startsWith('mailto:')
  const classes = cn(
    'area-toque inline-flex items-center gap-1 font-corpo font-semibold text-texto underline decoration-1 underline-offset-4',
    'transition-colors duration-(--movimento-rapido) ease-saida hover:text-destaque',
    className,
  )

  if (externo) {
    return (
      <a
        href={para}
        {...(novaAba && { target: '_blank', rel: 'noopener noreferrer' })}
        className={classes}
        aria-label={rotulo}
        {...eventos}
      >
        {conteudo}
        <ArrowUpRight aria-hidden className="size-4" />
        {novaAba && !rotulo && <span className="sr-only">{t('geral.abreEmNovaAba')}</span>}
      </a>
    )
  }

  return (
    <Link to={para} className={classes} aria-label={rotulo} {...eventos}>
      {conteudo}
    </Link>
  )
}
