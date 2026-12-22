import type { ReactNode } from 'react'

interface CartaoSobreProps {
  /** Ícone ou rótulo acima do título. */
  topo: ReactNode
  titulo: string
  texto: string
  /** Link no fim do cartão, quando houver. */
  children?: ReactNode
}

/** Cartão dos blocos "estudando agora" e "fora do terminal". */
export function CartaoSobre({ topo, titulo, texto, children }: CartaoSobreProps) {
  return (
    <li className="flex flex-col items-start gap-3 border border-borda bg-superficie p-6">
      {topo}
      <h3 className="t-titulo-m text-texto">{titulo}</h3>
      <p className="t-corpo-m text-texto-suave">{texto}</p>
      {children}
    </li>
  )
}
