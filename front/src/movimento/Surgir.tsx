import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { useVisto } from './useVisto'

interface SurgirProps {
  children: ReactNode
  /** Posição na fila: cada item espera 60 ms a mais que o anterior (até o 6º). */
  ordem?: number
  className?: string
}

/** Conteúdo que entra ao rolar: opacidade 0 → 1 e sobe 12px em 420 ms, uma vez só. */
export function Surgir({ children, ordem = 0, className }: SurgirProps) {
  const { ref, visto } = useVisto<HTMLDivElement>()
  return (
    <div ref={ref} data-visto={visto} style={{ transitionDelay: `${Math.min(ordem, 5) * 60}ms` }} className={cn('surgir', className)}>
      {children}
    </div>
  )
}
