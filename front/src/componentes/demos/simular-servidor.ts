import type { CenarioServidor } from '@/dados/exemplos-demos'

export type EstadoRequisicao = 'aguardando' | 'na-fila' | 'processando' | 'atendida' | 'recusada'

export interface QuadroServidor {
  requisicoes: EstadoRequisicao[]
  /** Um item por worker: true enquanto atende. */
  workers: boolean[]
  naFila: number
}

/** Calcula todos os quadros de uma vez; o componente só mostra o quadro do passo atual. */
export function simularServidor(cenario: CenarioServidor, comWorkers: boolean): QuadroServidor[] {
  const { ondas, vagasNaFila, passosPorRequisicao } = cenario
  const quantos = comWorkers ? cenario.workers.ligado : cenario.workers.desligado
  const total = ondas.reduce((soma, onda) => soma + onda.requisicoes, 0)
  const ultimaOnda = Math.max(...ondas.map((onda) => onda.passo))

  const requisicoes = Array<EstadoRequisicao>(total).fill('aguardando')
  const workers = Array.from({ length: quantos }, () => ({ requisicao: -1, livreEm: 0 }))
  const fila: number[] = []
  const quadros: QuadroServidor[] = []
  let proxima = 0

  for (let passo = 0; ; passo++) {
    // 1. Quem terminou responde 200 e pega o próximo da fila.
    for (const worker of workers) {
      if (worker.requisicao >= 0 && worker.livreEm <= passo) {
        requisicoes[worker.requisicao] = 'atendida'
        worker.requisicao = -1
      }
      const daFila = worker.requisicao < 0 ? fila.shift() : undefined
      if (daFila !== undefined) {
        worker.requisicao = daFila
        worker.livreEm = passo + passosPorRequisicao
        requisicoes[daFila] = 'processando'
      }
    }

    // 2. A onda chega: worker livre, depois fila, depois 503.
    const chegando = ondas.find((onda) => onda.passo === passo)?.requisicoes ?? 0
    for (let n = 0; n < chegando; n++) {
      const requisicao = proxima++
      const livre = workers.find((worker) => worker.requisicao < 0)
      if (livre) {
        livre.requisicao = requisicao
        livre.livreEm = passo + passosPorRequisicao
        requisicoes[requisicao] = 'processando'
      } else if (fila.length < vagasNaFila) {
        fila.push(requisicao)
        requisicoes[requisicao] = 'na-fila'
      } else {
        requisicoes[requisicao] = 'recusada'
      }
    }

    const ocupados = workers.map((worker) => worker.requisicao >= 0)
    quadros.push({ requisicoes: [...requisicoes], workers: ocupados, naFila: fila.length })
    if (passo >= ultimaOnda && !ocupados.includes(true)) return quadros
  }
}
