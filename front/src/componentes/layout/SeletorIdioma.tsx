import { useTranslation } from 'react-i18next'
import { IDIOMAS, type Idioma } from '@/i18n'
import { cn } from '@/lib/cn'

/** Seletor de idioma PT/EN: troca na hora e mantém a rota atual (DESIGN.md, seção 7). */
export function SeletorIdioma({ className }: { className?: string }) {
  const { t, i18n } = useTranslation()
  const atual = (i18n.resolvedLanguage ?? 'pt') as Idioma

  return (
    <div
      role="group"
      aria-label={t('menu.idioma')}
      className={cn('inline-flex h-[26px] items-stretch rounded-pilula border border-borda-controle p-0.5', className)}
    >
      {IDIOMAS.map((idioma) => (
        <button
          key={idioma}
          type="button"
          lang={idioma === 'pt' ? 'pt-BR' : 'en'}
          aria-pressed={atual === idioma}
          onClick={() => void i18n.changeLanguage(idioma)}
          className={cn(
            'area-toque t-mono-micro w-9 rounded-pequeno transition-colors duration-(--movimento-instantaneo)',
            atual === idioma ? 'bg-texto text-fundo' : 'text-texto-suave hover:text-texto',
          )}
        >
          {idioma.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
