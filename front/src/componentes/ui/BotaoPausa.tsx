import { Pause, Play } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { BotaoIcone } from './BotaoIcone'

interface BotaoPausaProps {
  /** Nome da animação, lido pelo leitor de tela. */
  nome: string
  pausado: boolean
  aoMudar: (pausado: boolean) => void
  className?: string
}

/** Pausa e continua uma animação que roda sem parar (WCAG 2.2.2). Não mostrar com movimento reduzido. */
export function BotaoPausa({ nome, pausado, aoMudar, className }: BotaoPausaProps) {
  const { t } = useTranslation()
  const Icone = pausado ? Play : Pause
  return (
    <BotaoIcone aria-label={t(pausado ? 'geral.continuar' : 'geral.pausar', { nome })} onClick={() => aoMudar(!pausado)} className={className}>
      <Icone aria-hidden />
    </BotaoIcone>
  )
}
