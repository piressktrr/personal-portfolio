import { Download } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { estilosBotao } from '@/componentes/ui/estilos-botao'
import { cn } from '@/lib/cn'
import { CURRICULO } from '@/dados/exemplos-inicio'

/** Download do currículo no idioma ativo (PDF provisório em public/curriculo/). */
export function LinkCurriculo({ children, className }: { children: ReactNode; className?: string }) {
  const { i18n } = useTranslation()
  const href = i18n.resolvedLanguage === 'en' ? CURRICULO.en : CURRICULO.pt
  return (
    <a href={href} download className={cn(estilosBotao({ estilo: 'secundario' }), className)}>
      {children}
      <Download aria-hidden />
    </a>
  )
}
