import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

/** Ritmo das simulações: um passo a cada 130 ms, uns 6 a 8 s no total. */
const MS_POR_PASSO = 130
/** Parte da demo que precisa estar na tela para ela andar. */
const PARTE_VISIVEL = 0.4

const consultaReduzido = '(prefers-reduced-motion: reduce)'

function assinarReduzido(avisar: () => void) {
  const consulta = window.matchMedia(consultaReduzido)
  consulta.addEventListener('change', avisar)
  return () => consulta.removeEventListener('change', avisar)
}

function assinarAba(avisar: () => void) {
  document.addEventListener('visibilitychange', avisar)
  return () => document.removeEventListener('visibilitychange', avisar)
}

/**
 * Relógio das demos. Começa quando a demo entra na tela, para sozinho no fim, espera fora da
 * tela ou com a aba escondida e pode ser pausado (DESIGN.md, seção 5).
 * Com movimento reduzido, vai direto para o resultado.
 */
export function useSimulacao(totalPassos: number) {
  const alvo = useRef<HTMLDivElement>(null)
  const [passoAtual, setPassoAtual] = useState(0)
  const [pausada, setPausada] = useState(false)
  const [naTela, setNaTela] = useState(false)
  const reduzido = useSyncExternalStore(assinarReduzido, () => window.matchMedia(consultaReduzido).matches)
  const abaVisivel = useSyncExternalStore(assinarAba, () => !document.hidden)

  const passo = reduzido ? totalPassos : Math.min(passoAtual, totalPassos)
  const concluida = passo >= totalPassos
  const andando = naTela && abaVisivel && !pausada && !concluida

  useEffect(() => {
    if (!alvo.current) return
    const observador = new IntersectionObserver(([entrada]) => setNaTela(entrada.isIntersecting), {
      threshold: PARTE_VISIVEL,
    })
    observador.observe(alvo.current)
    return () => observador.disconnect()
  }, [])

  useEffect(() => {
    if (!andando) return
    const relogio = setInterval(() => setPassoAtual((anterior) => anterior + 1), MS_POR_PASSO)
    return () => clearInterval(relogio)
  }, [andando])

  function reiniciar() {
    setPassoAtual(0)
    setPausada(false)
  }

  return { alvo, passo, concluida, pausada, reduzido, reiniciar, alternarPausa: () => setPausada((p) => !p) }
}

export type Simulacao = ReturnType<typeof useSimulacao>
