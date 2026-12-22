import type { CenarioBilheteria } from '@/dados/exemplos-demos'

export type EstadoCompra = 'aguardando' | 'esperando-lock' | 'comprando' | 'vendido' | 'recusado'

interface Compra {
  chegada: number
  /** Passo em que a leitura do assento acontece (com lock, só depois de conseguir o lock). */
  inicio: number
  /** Passo em que a resposta sai. */
  fim: number
  vendeu: boolean
}

export interface SimulacaoBilheteria {
  compras: Compra[]
  totalPassos: number
}

/** Sorteio com semente fixa: a ordem parece solta, mas é igual em toda visita. */
function criarSorteio(semente: number) {
  let estado = semente
  return () => {
    estado = (estado * 1664525 + 1013904223) % 4294967296
    return estado / 4294967296
  }
}

function chegadas({ compradores, disputa, demais }: CenarioBilheteria): number[] {
  const sorteio = criarSorteio(201)
  const lista = Array.from(
    { length: compradores },
    () => demais.de + Math.floor(sorteio() * (demais.ate - demais.de + 1)),
  )
  for (const { comprador, chegada } of disputa) lista[comprador] = chegada
  return lista
}

/**
 * Sem lock, quem lê o assento antes da primeira gravação acha que ele está livre e também vende.
 * Com lock, só um lê e grava por vez; o próximo já encontra o assento vendido.
 */
export function simularBilheteria(cenario: CenarioBilheteria, comLock: boolean): SimulacaoBilheteria {
  const { passosParaGravar } = cenario
  const lista = chegadas(cenario)
  const compras: Compra[] = lista.map((chegada) => ({ chegada, inicio: chegada, fim: chegada, vendeu: false }))
  const porChegada = lista.map((_, i) => i).sort((a, b) => lista[a] - lista[b] || a - b)

  let vendidoEm = Infinity
  let lockLivreEm = 0
  for (const i of porChegada) {
    const compra = compras[i]
    if (comLock) compra.inicio = Math.max(compra.chegada, lockLivreEm)
    compra.vendeu = compra.inicio < vendidoEm
    compra.fim = compra.vendeu ? compra.inicio + passosParaGravar : compra.inicio
    if (compra.vendeu) {
      vendidoEm = Math.min(vendidoEm, compra.fim)
      lockLivreEm = compra.fim
    }
  }

  return { compras, totalPassos: Math.max(...compras.map((c) => c.fim)) }
}

export function estadoDaCompra(compra: Compra, passo: number): EstadoCompra {
  if (passo < compra.chegada) return 'aguardando'
  if (passo < compra.inicio) return 'esperando-lock'
  if (passo < compra.fim) return 'comprando'
  return compra.vendeu ? 'vendido' : 'recusado'
}
