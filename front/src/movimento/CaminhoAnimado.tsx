import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { useMovimentoReduzido } from './useMovimentoReduzido'

/** Mesmos nomes do componente "Nó do pipeline" no Figma. */
export type EstadoNo = 'inativo' | 'ativo' | 'concluido'

export interface CaminhoAnimadoProps {
  /** Quantos nós o diagrama tem (o último é "Você"). */
  quantidade: number
  /** Desenha os nós. Cada um leva `data-no-deploy`, `position: relative` e fundo opaco. */
  children: (estados: EstadoNo[]) => ReactNode
}

/**
 * Caminho do deploy sincronizado com a rolagem. A Motion é baixada em um arquivo separado, só
 * quando o diagrama está a uma tela de distância; até ela chegar (ou se falhar, ou com movimento reduzido), tudo aparece concluído.
 */
export function CaminhoAnimado(props: CaminhoAnimadoProps) {
  const reduzido = useMovimentoReduzido()
  const [Animado, setAnimado] = useState<ComponentType<CaminhoAnimadoProps> | null>(null)

  const caixa = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduzido || !caixa.current || !('IntersectionObserver' in window)) return
    let ativo = true
    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return
        observador.disconnect()
        import('./CaminhoComMotion').then((m) => ativo && setAnimado(() => m.CaminhoComMotion)).catch(() => {})
      },
      { rootMargin: '100% 0px' },
    )
    observador.observe(caixa.current)
    return () => {
      ativo = false
      observador.disconnect()
    }
  }, [reduzido])

  if (Animado && !reduzido) return <Animado {...props} />
  return (
    <div ref={caixa} className="caminho caminho-parado">
      {props.children(Array.from({ length: props.quantidade }, () => 'concluido'))}
    </div>
  )
}
