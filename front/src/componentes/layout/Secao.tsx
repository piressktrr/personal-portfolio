import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SecaoProps {
  id?: string
  /** id do título que nomeia a seção para o leitor de tela. */
  rotuloId?: string
  children: ReactNode
  className?: string
}

/**
 * Bloco de seção: fundo do tema, linha fina no topo, conteúdo até 1200px
 * com margem 64/40/20. Os 72px de cima e de baixo somam o espaço entre seções (Figma).
 */
export function Secao({ id, rotuloId, children, className }: SecaoProps) {
  return (
    <section
      id={id}
      // Com âncora, recebe o foco quando o menu leva até ela.
      tabIndex={id ? -1 : undefined}
      aria-labelledby={rotuloId}
      className={cn('border-t border-borda bg-fundo outline-none px-5 py-16 md:px-10 lg:px-16 lg:py-[72px]', className)}
    >
      <div className="mx-auto flex max-w-(--layout-conteudo) flex-col gap-10">{children}</div>
    </section>
  )
}
