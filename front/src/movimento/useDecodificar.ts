import { useCallback, useState, type FocusEvent } from 'react'
import { movimentoReduzido } from './useMovimentoReduzido'

/** Durações do DESIGN.md: link de texto e título do card de projeto. */
export const DECODIFICAR_LINK = 320
export const DECODIFICAR_CARD = 420

export interface ControleDecodificar {
  /** Muda a cada disparo; 0 = ainda não rodou. */
  rodada: number
  duracao: number
}

/**
 * Liga o efeito de decodificar a um link ou card. Espalhe `eventos` no elemento clicável
 * e passe `controle` para o <TextoDecodificado> dentro dele.
 * Só dispara com mouse de verdade ou foco pelo teclado; no toque, não acontece.
 */
export function useDecodificar(duracao: number = DECODIFICAR_LINK) {
  const [rodada, setRodada] = useState(0)

  const disparar = useCallback(() => {
    if (!movimentoReduzido()) setRodada((r) => r + 1)
  }, [])
  const onPointerEnter = useCallback(() => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) disparar()
  }, [disparar])
  const onFocus = useCallback(
    (e: FocusEvent) => {
      if (e.currentTarget === e.target && e.target.matches(':focus-visible')) disparar()
    },
    [disparar],
  )

  return { eventos: { onPointerEnter, onFocus }, controle: { rodada, duracao } satisfies ControleDecodificar }
}
