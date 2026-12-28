import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cenarioServidor } from '@/dados/exemplos-demos'
import { cn } from '@/lib/cn'
import { MolduraDemo } from './MolduraDemo'
import { QuadroDemo } from './QuadroDemo'
import { simularServidor, type EstadoRequisicao } from './simular-servidor'
import { useSimulacao } from './useSimulacao'

const COR: Record<EstadoRequisicao, string> = {
  aguardando: 'border border-borda',
  'na-fila': 'bg-destaque',
  processando: 'bg-texto',
  atendida: 'bg-heat-2',
  recusada: 'bg-status-erro',
}

const { vagasNaFila, workers } = cenarioServidor
const totalRequisicoes = cenarioServidor.ondas.reduce((soma, onda) => soma + onda.requisicoes, 0)

/** 120 requisições em ondas. Com 1 worker a fila de 16 enche e sobra 503; com 8, quase tudo é 200. */
export function DemoServidorComFila({ className }: { className?: string }) {
  const { t } = useTranslation()
  const [comWorkers, setComWorkers] = useState(false)
  const quadros = useMemo(() => simularServidor(cenarioServidor, comWorkers), [comWorkers])
  const simulacao = useSimulacao(quadros.length - 1)
  const quadro = quadros[simulacao.passo]

  const recusadas = quadro.requisicoes.filter((estado) => estado === 'recusada').length
  const atendidas = quadro.requisicoes.filter((estado) => estado === 'atendida').length
  const cheia = quadro.naFila === vagasNaFila
  const situacao = cheia ? 'cheia' : quadro.naFila === 0 ? 'vazia' : 'folgada'

  return (
    <MolduraDemo
      className={className}
      nome={t('demos.servidor.nome')}
      descricao={t('demos.servidor.descricao', { total: totalRequisicoes, vagas: vagasNaFila })}
      tecnica={t('demos.servidor.tecnica')}
      ligado={comWorkers}
      aoMudar={setComWorkers}
      simulacao={simulacao}
      legenda={[
        { cor: COR.atendida, texto: t('demos.servidor.atendida') },
        { cor: COR.recusada, texto: t('demos.servidor.recusada') },
        { cor: COR['na-fila'], texto: t('demos.servidor.naFila'), passageiro: true },
        { cor: COR.processando, texto: t('demos.servidor.processando'), passageiro: true },
      ]}
      resultados={[
        { texto: `503 · ${t('demos.servidor.recusadas', { count: recusadas })}`, cor: 'text-status-erro' },
        { texto: `200 · ${t('demos.servidor.atendidas', { count: atendidas })}`, cor: 'text-texto-suave' },
      ]}
      conclusao={
        comWorkers
          ? { texto: t('demos.servidor.conclusaoLigado', { workers: workers.ligado }), cor: 'text-texto-suave' }
          : { texto: t('demos.servidor.conclusaoDesligado'), cor: 'text-destaque' }
      }
    >
      <div aria-hidden className="t-mono-micro flex flex-wrap items-center gap-1.5 text-texto-suave">
        <span className="w-16">{t('demos.servidor.workers')}</span>
        {Array.from({ length: workers.ligado }, (_, i) => {
          const existe = i < quadro.workers.length
          return (
            <span
              key={i}
              className={cn(
                'border border-borda px-1.5 py-1 transition-colors duration-(--movimento-rapido)',
                existe ? 'bg-heat-2 text-texto' : 'bg-superficie text-texto-suave',
                quadro.workers[i] && 'border-destaque',
              )}
            >
              w{i + 1}
            </span>
          )
        })}
      </div>

      <div aria-hidden className="t-mono-micro flex flex-wrap items-center gap-x-[3px] gap-y-1.5 text-texto-suave">
        <span className="w-16">{t('demos.servidor.fila')}</span>
        {Array.from({ length: vagasNaFila }, (_, i) => (
          <span key={i} className={cn('h-2.5 w-[18px]', i < quadro.naFila ? 'bg-destaque' : 'bg-borda')} />
        ))}
        <span className={cn('pl-1', cheia && 'text-status-erro')}>
          {quadro.naFila}/{vagasNaFila} · {t(`demos.servidor.${situacao}`)}
        </span>
      </div>

      <QuadroDemo cores={quadro.requisicoes.map((estado) => COR[estado])} />
    </MolduraDemo>
  )
}
