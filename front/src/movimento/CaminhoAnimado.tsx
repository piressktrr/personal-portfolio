import { useEffect, useState, type ComponentType, type ReactNode } from 'react'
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
 * Caminho do deploy sincronizado com a rolagem. A Motion só é baixada aqui, em um arquivo
 * separado; até ela chegar (ou se falhar, ou com movimento reduzido), tudo aparece concluído.
 */
export function CaminhoAnimado(props: CaminhoAnimadoProps) {
  const reduzido = useMovimentoReduzido()
  const [Animado, setAnimado] = useState<ComponentType<CaminhoAnimadoProps> | null>(null)

  useEffect(() => {
    if (reduzido) return
    let ativo = true
    import('./CaminhoComMotion')
      .then((m) => ativo && setAnimado(() => m.CaminhoComMotion))
      .catch(() => {})
    return () => {
      ativo = false
    }
  }, [reduzido])

  if (Animado && !reduzido) return <Animado {...props} />
  return <div className="caminho caminho-parado">{props.children(Array.from({ length: props.quantidade }, () => 'concluido'))}</div>
}
