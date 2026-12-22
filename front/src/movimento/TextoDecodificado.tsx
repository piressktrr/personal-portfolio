import { useEffect, useRef, useState } from 'react'
import type { ControleDecodificar } from './useDecodificar'

/** Os mesmos caracteres da figura em ASCII. */
const GLIFOS = '@%#*+=-:'
const TROCA = 45

/**
 * Texto que se decodifica quando o `controle` dispara. Parado, é texto comum.
 * Rodando, cada letra segue no lugar (transparente) com um caractere sorteado por cima,
 * então a largura não muda e o leitor de tela continua lendo o texto certo.
 */
export function TextoDecodificado({ texto, controle }: { texto: string; controle: ControleDecodificar }) {
  const { rodada, duracao } = controle
  const [terminada, setTerminada] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const rodando = rodada > terminada

  useEffect(() => {
    if (!rodando) return
    const letras = [...(ref.current?.querySelectorAll<HTMLElement>('.letra') ?? [])]
    const inicio = performance.now()
    let ultimaTroca = -1
    let quadro = 0
    const passo = (agora: number) => {
      const p = (agora - inicio) / duracao
      const troca = Math.floor((agora - inicio) / TROCA)
      letras.forEach((letra, i) => {
        if (p >= 0.25 + (0.75 * i) / letras.length) delete letra.dataset.glifo
        else if (troca !== ultimaTroca) letra.dataset.glifo = GLIFOS[Math.floor(Math.random() * GLIFOS.length)]
      })
      ultimaTroca = troca
      if (p < 1) quadro = requestAnimationFrame(passo)
      else setTerminada(rodada)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [rodando, rodada, duracao])

  return (
    <span ref={ref}>
      {rodando
        ? Array.from(texto, (c, i) =>
            /\s/.test(c) ? (
              c
            ) : (
              <span key={i} className="letra">
                {c}
              </span>
            ),
          )
        : texto}
    </span>
  )
}
