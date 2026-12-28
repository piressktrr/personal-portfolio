import { Link } from 'react-router'

/** Link de complemento ("+ Trajetória", "+ Blog"): páginas separadas do portfólio. */
export function LinkComplemento({ para, texto, aoClicar }: { para: string; texto: string; aoClicar?: () => void }) {
  return (
    <Link
      to={para}
      onClick={aoClicar}
      className="area-toque t-mono-rotulo inline-flex items-center gap-1.5 text-texto transition-colors duration-(--movimento-rapido) hover:text-destaque"
    >
      <span aria-hidden className="text-texto-suave">
        +
      </span>
      {texto}
    </Link>
  )
}
