/**
 * Cenários das simulações dos cards de projeto. Projetos inventados por enquanto:
 * os reais entram depois. Nada aqui chama API; tudo roda no navegador (RN-08).
 * O tempo é contado em passos, então o mesmo cenário dá sempre o mesmo resultado.
 */

/** Bilheteria: 200 pessoas tentam comprar o mesmo assento. */
export interface CenarioBilheteria {
  compradores: number
  /** Quem chega primeiro, com pouca diferença: posição no quadro e passo da chegada. */
  disputa: { comprador: number; chegada: number }[]
  /** Os outros chegam espalhados neste intervalo de passos. */
  demais: { de: number; ate: number }
  /** Passos entre ler que o assento está livre e gravar a venda. */
  passosParaGravar: number
}

export const cenarioBilheteria: CenarioBilheteria = {
  compradores: 200,
  disputa: [
    { comprador: 17, chegada: 3 },
    { comprador: 64, chegada: 6 },
  ],
  demais: { de: 13, ate: 42 },
  passosParaGravar: 7,
}

/** Servidor HTTP com fila: as requisições chegam em ondas. */
export interface CenarioServidor {
  ondas: { passo: number; requisicoes: number }[]
  vagasNaFila: number
  workers: { desligado: number; ligado: number }
  /** Passos que um worker leva para atender uma requisição. */
  passosPorRequisicao: number
}

export const cenarioServidor: CenarioServidor = {
  ondas: [
    { passo: 1, requisicoes: 11 },
    { passo: 5, requisicoes: 10 },
    { passo: 9, requisicoes: 11 },
    { passo: 14, requisicoes: 10 },
    { passo: 18, requisicoes: 11 },
    // O pico: nem 8 workers e 16 vagas seguram 26 de uma vez.
    { passo: 22, requisicoes: 26 },
    { passo: 27, requisicoes: 10 },
    { passo: 31, requisicoes: 11 },
    { passo: 35, requisicoes: 9 },
    { passo: 40, requisicoes: 11 },
  ],
  vagasNaFila: 16,
  workers: { desligado: 1, ligado: 8 },
  passosPorRequisicao: 1,
}
