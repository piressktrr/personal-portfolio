import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface RolavelProps {
  /** Nome da área para o leitor de tela, usado só quando ela rola. */
  rotulo: string
  children: ReactNode
  /** Classes da caixa que rola. */
  className?: string
  /** Abre já no fim da rolagem (ex.: heatmap nas semanas mais recentes). */
  comecarNoFim?: boolean
}

/**
 * Área que rola na horizontal quando o conteúdo não cabe. Só aí recebe foco pelo teclado
 * e mostra a sombra na borda, para ficar claro que tem mais conteúdo para o lado.
 */
export function Rolavel({ rotulo, children, className, comecarNoFim = false }: RolavelProps) {
  const caixa = useRef<HTMLDivElement>(null)
  const [falta, setFalta] = useState({ antes: false, depois: false })

  const medir = useCallback(() => {
    const el = caixa.current
    if (!el) return
    const antes = el.scrollLeft > 1
    const depois = el.scrollLeft + el.clientWidth < el.scrollWidth - 1
    setFalta((atual) => (atual.antes === antes && atual.depois === depois ? atual : { antes, depois }))
  }, [])

  useEffect(() => {
    const el = caixa.current
    if (!el) return
    if (comecarNoFim) el.scrollLeft = el.scrollWidth
    const observador = new ResizeObserver(medir)
    observador.observe(el)
    if (el.firstElementChild) observador.observe(el.firstElementChild)
    return () => observador.disconnect()
  }, [comecarNoFim, medir])

  const rola = falta.antes || falta.depois
  return (
    <div className="relative">
      <div
        ref={caixa}
        onScroll={medir}
        {...(rola && { role: 'region', tabIndex: 0, 'aria-label': rotulo })}
        className={cn('rolagem-fina overflow-x-auto', className)}
      >
        {children}
      </div>
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-y-0 left-0 w-10 bg-linear-to-r from-superficie to-transparente transition-opacity',
          !falta.antes && 'opacity-0',
        )}
      />
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-superficie to-transparente transition-opacity',
          !falta.depois && 'opacity-0',
        )}
      />
    </div>
  )
}
