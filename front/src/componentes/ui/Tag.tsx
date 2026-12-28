import { cn } from '@/lib/cn'

interface TagProps {
  children: string
  /** Preenchido só na tecnologia principal do card (DESIGN.md, seção 7). */
  preenchida?: boolean
  className?: string
}

/** Tag de stack em minúsculas (`#go`). Até 5 por card. */
export function Tag({ children, preenchida = false, className }: TagProps) {
  return (
    <span
      className={cn(
        't-mono-tag inline-flex items-center rounded-pilula border px-2 py-1',
        preenchida ? 'border-texto bg-texto text-fundo' : 'border-borda text-texto-suave',
        className,
      )}
    >
      #{children.replace(/^#/, '')}
    </span>
  )
}
