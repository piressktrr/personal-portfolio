import { Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { usePreferencias } from '@/preferencias/contexto'

/**
 * Botão de tema: mostra o tema em uso (lua ou sol + texto); o aria-label diz a ação.
 * Abre no escuro e salva a escolha (DESIGN.md, seção 7).
 */
export function BotaoTema({ className }: { className?: string }) {
  const { t } = useTranslation()
  const { contexto, alternarContexto } = usePreferencias()
  const escuro = contexto === 'escuro'

  return (
    <button
      type="button"
      onClick={alternarContexto}
      aria-label={escuro ? t('menu.mudarParaClaro') : t('menu.mudarParaEscuro')}
      className={cn(
        'inline-flex h-[34px] items-center gap-2 rounded-pilula border border-borda-controle px-3 text-texto-suave',
        'transition-colors duration-(--movimento-rapido) hover:border-texto hover:text-texto',
        'area-toque',
        className,
      )}
    >
      {escuro ? <Moon aria-hidden className="size-4" /> : <Sun aria-hidden className="size-4" />}
      <span className="t-mono-micro">{escuro ? t('menu.temaEscuro') : t('menu.temaClaro')}</span>
    </button>
  )
}
