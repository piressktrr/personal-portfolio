import { cn } from '@/lib/cn'
import { LOGO_PP_P1, LOGO_PP_P2, LOGO_PP_VIEWBOX } from './logo-pp-caminhos'

interface LogoPPProps {
  className?: string
  /** Texto para leitor de tela. Sem ele o logo é decorativo. */
  rotulo?: string
}

/**
 * Logo PP embutido, para as cores seguirem o tema: primeiro P em --cor-marca-1,
 * segundo em --cor-marca-2 (no claro o creme vira carvão). DESIGN.md, seção 6.
 */
export function LogoPP({ className, rotulo }: LogoPPProps) {
  return (
    <svg
      viewBox={LOGO_PP_VIEWBOX}
      className={cn('h-10 w-auto', className)}
      role={rotulo ? 'img' : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
      focusable="false"
    >
      <path fill="var(--cor-marca-1)" fillRule="evenodd" d={LOGO_PP_P1} />
      <path fill="var(--cor-marca-2)" fillRule="evenodd" d={LOGO_PP_P2} />
    </svg>
  )
}
