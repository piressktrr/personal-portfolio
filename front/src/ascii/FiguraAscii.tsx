import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import './ascii.css'
import { iniciarFigura } from './motor-figura'

interface FiguraAsciiProps {
  /** Promise que resolve quando o boot termina. Sem ela, a figura começa na hora. Mantenha a mesma entre renders. */
  quando?: Promise<unknown>
  className?: string
}

/** Figura do topo: sete mascotes de tecnologia em ASCII, em ordem aleatória. Ocupa a largura do pai. */
export function FiguraAscii({ quando, className }: FiguraAsciiProps) {
  const { t } = useTranslation()
  const caixa = useRef<HTMLDivElement>(null)
  const tela = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!caixa.current || !tela.current) return
    return iniciarFigura(caixa.current, tela.current, quando)
  }, [quando])

  return (
    <div ref={caixa} className={cn('figura-ascii', className)}>
      <canvas ref={tela} aria-hidden="true" />
      <span className="sr-only">{t('ascii.figura')}</span>
    </div>
  )
}
