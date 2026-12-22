import { Volume2, VolumeX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { usePreferencias } from '@/preferencias/contexto'

/** Botão de som: começa mudo; a pessoa liga e a escolha fica salva (DESIGN.md, seção 7). */
export function BotaoSom({ className }: { className?: string }) {
  const { t } = useTranslation()
  const { somLigado, alternarSom } = usePreferencias()

  return (
    <button
      type="button"
      onClick={alternarSom}
      aria-pressed={somLigado}
      aria-label={somLigado ? t('menu.desligarSom') : t('menu.ligarSom')}
      className={cn(
        'inline-flex h-[34px] items-center gap-2 rounded-pilula border border-borda-controle px-3',
        'transition-colors duration-(--movimento-rapido) hover:border-texto',
        somLigado ? 'text-destaque' : 'text-texto-suave hover:text-texto',
        'area-toque',
        className,
      )}
    >
      {somLigado ? <Volume2 aria-hidden className="size-4" /> : <VolumeX aria-hidden className="size-4" />}
      <span className="t-mono-micro">{somLigado ? t('menu.somOn') : t('menu.somOff')}</span>
    </button>
  )
}
