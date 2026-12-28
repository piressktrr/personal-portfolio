import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cenarioBilheteria } from '@/dados/exemplos-demos'
import { MolduraDemo, type ItemLegenda } from './MolduraDemo'
import { QuadroDemo } from './QuadroDemo'
import { estadoDaCompra, simularBilheteria, type EstadoCompra } from './simular-bilheteria'
import { useSimulacao } from './useSimulacao'

const COR: Record<EstadoCompra, string> = {
  aguardando: 'border border-borda',
  'esperando-lock': 'border-2 border-destaque',
  comprando: 'bg-destaque',
  vendido: 'bg-status-concluido',
  recusado: 'bg-borda',
}
const COR_VENDA_DUPLA = 'bg-status-erro'

/** 200 compradores disputam 1 assento. Sem lock, 2 recebem 201; com lock, só 1. */
export function DemoBilheteria({ className }: { className?: string }) {
  const { t } = useTranslation()
  const [comLock, setComLock] = useState(false)
  const { compras, totalPassos } = useMemo(() => simularBilheteria(cenarioBilheteria, comLock), [comLock])
  const simulacao = useSimulacao(totalPassos)

  const estados = compras.map((compra) => estadoDaCompra(compra, simulacao.passo))
  const vendidos = estados.filter((estado) => estado === 'vendido').length
  const recusados = estados.filter((estado) => estado === 'recusado').length
  const vendaDupla = vendidos > 1
  const cores = estados.map((estado) => (estado === 'vendido' && vendaDupla ? COR_VENDA_DUPLA : COR[estado]))

  const legenda: ItemLegenda[] = [
    // Fixa desde o começo, para a altura da demo não mudar no meio da rodada.
    !comLock
      ? { cor: COR_VENDA_DUPLA, texto: t('demos.bilheteria.vendidoDuasVezes') }
      : { cor: COR.vendido, texto: t('demos.bilheteria.vendido') },
    { cor: COR.recusado, texto: t('demos.bilheteria.recusado') },
    { cor: COR.comprando, texto: t('demos.bilheteria.comprando'), passageiro: true },
  ]
  if (comLock) {
    legenda.push({ cor: COR['esperando-lock'], texto: t('demos.bilheteria.esperandoLock'), passageiro: true })
  }

  return (
    <MolduraDemo
      className={className}
      nome={t('demos.bilheteria.nome')}
      descricao={t('demos.bilheteria.descricao', { total: cenarioBilheteria.compradores })}
      tecnica={t('demos.bilheteria.tecnica')}
      ligado={comLock}
      aoMudar={setComLock}
      simulacao={simulacao}
      legenda={legenda}
      resultados={[
        {
          texto: `201 · ${t('demos.bilheteria.vendidos', { count: vendidos })}`,
          cor: vendaDupla ? 'text-status-erro' : 'text-status-concluido',
        },
        { texto: `409 · ${t('demos.bilheteria.recusados', { count: recusados })}`, cor: 'text-texto-suave' },
      ]}
      conclusao={
        comLock
          ? { texto: t('demos.bilheteria.conclusaoLigado'), cor: 'text-texto-suave' }
          : { texto: t('demos.bilheteria.conclusaoDesligado'), cor: 'text-destaque' }
      }
    >
      <QuadroDemo cores={cores} />
    </MolduraDemo>
  )
}
