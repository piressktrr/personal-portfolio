import { cn } from '@/lib/cn'

interface FiltroProps {
  rotulo: string
  contagem: number
  ativo: boolean
  aoEscolher: () => void
}

/** Filtro de categoria do blog (DESIGN.md, seção 7). A área de toque é maior que o desenho. */
export function Filtro({ rotulo, contagem, ativo, aoEscolher }: FiltroProps) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      onClick={aoEscolher}
      className={cn(
        'area-toque inline-flex items-center gap-2 border px-3 py-1',
        'transition-colors duration-(--movimento-rapido) ease-saida',
        ativo
          ? 'border-destaque bg-destaque text-sobre-destaque'
          : 'border-borda-controle text-texto hover:border-texto',
      )}
    >
      <span className="t-mono-tag">{rotulo}</span>
      <span className={cn('t-mono-micro', !ativo && 'text-texto-suave')}>{contagem}</span>
    </button>
  )
}
