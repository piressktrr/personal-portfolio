import { Link } from 'react-router'
import { cn } from '@/lib/cn'

interface ItemMenuProps {
  numero: string
  texto: string
  para: string
  ativo?: boolean
  aoClicar?: () => void
  /** Grande no menu aberto do celular. */
  tamanho?: 'faixa' | 'grande'
}

/** Item de menu: número mono + texto; Ativo = seção visível (DESIGN.md, seção 7). */
export function ItemMenu({ numero, texto, para, ativo = false, aoClicar, tamanho = 'faixa' }: ItemMenuProps) {
  if (tamanho === 'grande') {
    return (
      <Link
        to={para}
        onClick={aoClicar}
        aria-current={ativo ? 'location' : undefined}
        className={cn(
          'flex items-baseline gap-4 border-b border-borda py-2 text-texto',
          'transition-colors duration-(--movimento-rapido) hover:text-destaque',
          ativo && 'text-destaque',
        )}
      >
        <span className="t-mono-micro w-5 shrink-0 text-texto-suave">{numero}</span>
        <span className="font-display text-[2.5rem] leading-[1.1] uppercase">{texto}</span>
      </Link>
    )
  }

  return (
    <Link
      to={para}
      onClick={aoClicar}
      aria-current={ativo ? 'location' : undefined}
      className={cn(
        'area-toque inline-flex items-baseline gap-1.5 border-b-2 border-transparent py-1 text-texto',
        'transition-colors duration-(--movimento-rapido) ease-saida hover:text-destaque',
        ativo && 'border-destaque text-destaque',
      )}
    >
      <span className={cn('t-mono-micro', ativo ? 'text-destaque' : 'text-texto-suave')}>{numero}</span>
      <span className="t-mono-rotulo text-[0.8125rem]">{texto}</span>
    </Link>
  )
}
