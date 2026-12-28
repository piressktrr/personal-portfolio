import { cn } from '@/lib/cn'

export type Status = 'concluido' | 'em-andamento' | 'pausado' | 'planejado'

const COR: Record<Status, string> = {
  concluido: 'bg-status-concluido',
  'em-andamento': 'bg-status-em-andamento',
  pausado: 'bg-status-pausado',
  planejado: 'bg-status-planejado',
}

interface BadgeStatusProps {
  status: Status
  /** Texto do status: nunca só a cor (DESIGN.md, seção 8). */
  children: string
  className?: string
}

/** Badge de status do projeto (RN-08): ponto colorido + texto. */
export function BadgeStatus({ status, children, className }: BadgeStatusProps) {
  return (
    <span className={cn('t-mono-rotulo inline-flex items-center gap-2 text-texto', className)}>
      <span aria-hidden className={cn('size-2 rounded-full', COR[status])} />
      {children}
    </span>
  )
}
