import type { ReactNode } from 'react'
import { Surgir } from '@/movimento'

interface CartaoSobreProps {
  /** Posição na fila de entrada. */
  ordem: number
  /** Ícone ou rótulo acima do título. */
  topo: ReactNode
  titulo: string
  texto: string
  /** Link no fim do cartão, quando houver. */
  children?: ReactNode
}

/** Cartão dos blocos "estudando agora" e "fora do terminal". */
export function CartaoSobre({ ordem, topo, titulo, texto, children }: CartaoSobreProps) {
  return (
    <li className="flex">
      <Surgir
        ordem={ordem}
        className="flex w-full flex-col items-start gap-3 border border-borda bg-superficie p-6"
      >
        {topo}
        <h3 className="t-titulo-m text-texto">{titulo}</h3>
        <p className="t-corpo-m text-texto-suave">{texto}</p>
        {children}
      </Surgir>
    </li>
  )
}
