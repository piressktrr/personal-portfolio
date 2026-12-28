import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { BotaoPausa } from '@/componentes/ui/BotaoPausa'
import { useMovimentoReduzido } from './useMovimentoReduzido'

/** Mesmos nomes do componente "Nó do pipeline" no Figma. */
export type EstadoNo = 'inativo' | 'ativo' | 'concluido'

export interface CaminhoAnimadoProps {
  /** Quantos nós o diagrama tem (o último é "Você"). */
  quantidade: number
  /** Desenha os nós. Cada um leva `data-no-deploy`, `position: relative` e fundo opaco. */
  children: (estados: EstadoNo[]) => ReactNode
}

export interface CaminhoComMotionProps extends CaminhoAnimadoProps {
  pausado: boolean
}

/**
 * Caminho do deploy rodando sem parar enquanto está na tela, com botão de pausa. A Motion é baixada em um arquivo separado, só
 * quando o diagrama está a uma tela de distância; até ela chegar (ou se falhar, ou com movimento reduzido), tudo aparece concluído.
 */
export function CaminhoAnimado(props: CaminhoAnimadoProps) {
  const { t } = useTranslation()
  const reduzido = useMovimentoReduzido()
  const [pausado, setPausado] = useState(false)
  const [Animado, setAnimado] = useState<ComponentType<CaminhoComMotionProps> | null>(null)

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

  if (reduzido) return <CaminhoParado {...props} />
  return (
    <div ref={caixa} className="flex flex-col gap-3">
      {Animado ? <Animado {...props} pausado={pausado} /> : <CaminhoParado {...props} />}
      <BotaoPausa nome={t('inicio.infraestrutura.animacao')} pausado={pausado} aoMudar={setPausado} className="self-end" />
    </div>
  )
}

function CaminhoParado({ quantidade, children }: CaminhoAnimadoProps) {
  return <div className="caminho caminho-parado">{children(Array.from({ length: quantidade }, () => 'concluido'))}</div>
}
