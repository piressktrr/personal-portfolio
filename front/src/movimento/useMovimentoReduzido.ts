import { useSyncExternalStore } from 'react'

const CONSULTA = '(prefers-reduced-motion: reduce)'

export function movimentoReduzido(): boolean {
  return window.matchMedia(CONSULTA).matches
}

function assinar(avisar: () => void) {
  const consulta = window.matchMedia(CONSULTA)
  consulta.addEventListener('change', avisar)
  return () => consulta.removeEventListener('change', avisar)
}

/** true quando o sistema pede menos movimento; reage se a pessoa mudar a opção com o site aberto. */
export function useMovimentoReduzido(): boolean {
  return useSyncExternalStore(assinar, movimentoReduzido)
}
