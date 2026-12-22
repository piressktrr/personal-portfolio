import { Pause, Play, RotateCcw } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { BotaoIcone } from '@/componentes/ui/BotaoIcone'
import { Interruptor } from '@/componentes/ui/Interruptor'
import { cn } from '@/lib/cn'
import type { Simulacao } from './useSimulacao'

export interface ItemLegenda {
  /** Classes de cor do quadradinho, as mesmas usadas no quadro. */
  cor: string
  texto: string
  /** Estado de passagem: some da legenda quando a simulação termina. */
  passageiro?: boolean
}

export interface Resultado {
  texto: string
  cor: string
}

interface MolduraDemoProps {
  nome: string
  descricao: string
  tecnica: string
  ligado: boolean
  aoMudar: (ligado: boolean) => void
  simulacao: Simulacao
  legenda: ItemLegenda[]
  resultados: Resultado[]
  /** Conclusão em poucas palavras; aparece no fim. */
  conclusao: Resultado
  children: ReactNode
  className?: string
}

/** Parte comum das demos: controles, legenda e resultado (Figma: Demo/Bilheteria e Demo/Servidor com fila). */
export function MolduraDemo({
  nome,
  descricao,
  tecnica,
  ligado,
  aoMudar,
  simulacao,
  legenda,
  resultados,
  conclusao,
  children,
  className,
}: MolduraDemoProps) {
  const { t } = useTranslation()
  const { alvo, concluida, pausada, reduzido, reiniciar, alternarPausa } = simulacao
  // O leitor de tela só ouve o resultado de uma rodada que a pessoa pediu.
  const [pediu, setPediu] = useState(false)

  function mudar(novo: boolean) {
    setPediu(true)
    aoMudar(novo)
    reiniciar()
  }

  function acionarBotao() {
    if (!concluida) return alternarPausa()
    setPediu(true)
    reiniciar()
  }

  const acao = concluida ? 'repetir' : pausada ? 'continuar' : 'pausar'
  const Icone = { repetir: RotateCcw, continuar: Play, pausar: Pause }[acao]

  return (
    <div
      ref={alvo}
      role="group"
      aria-label={nome}
      className={cn('flex min-h-[360px] w-full flex-col gap-3 border border-borda bg-fundo p-4', className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="t-mono-micro text-texto-suave">{descricao}</p>
        <div className="flex items-center gap-4 max-md:w-full max-md:justify-between">
          <Interruptor tecnica={tecnica} ligado={ligado} aoMudar={mudar} />
          {!reduzido && (
            <BotaoIcone aria-label={t(`demos.${acao}`, { nome })} onClick={acionarBotao}>
              <Icone aria-hidden />
            </BotaoIcone>
          )}
        </div>
      </div>

      {children}

      <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
        {legenda.map(({ cor, texto, passageiro }) => (
          <li
            key={texto}
            className={cn('t-mono-micro flex items-center gap-1.5 text-texto-suave', passageiro && concluida && 'invisible')}
          >
            <span aria-hidden className={cn('size-2.5', cor)} />
            {texto}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        {resultados.map(({ texto, cor }, i) => (
          <p key={i} className={cn('t-mono-rotulo', cor)}>
            {texto}
          </p>
        ))}
        <p className={cn('t-mono-micro', conclusao.cor, !concluida && 'invisible')}>
          <span aria-hidden>← </span>
          {conclusao.texto}
        </p>
      </div>

      <p role="status" className="sr-only">
        {pediu && concluida && [...resultados, conclusao].map(({ texto }) => texto).join('. ')}
      </p>
    </div>
  )
}
