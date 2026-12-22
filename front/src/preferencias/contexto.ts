import { createContext, useContext } from 'react'

export type Contexto = 'escuro' | 'claro'

export interface Preferencias {
  /** Tema do site inteiro: escuro (padrão) ou claro. Vira data-contexto no <html>. */
  contexto: Contexto
  alternarContexto: () => void
  /** Som dos cliques. Começa mudo; a pessoa liga e a escolha fica salva. */
  somLigado: boolean
  alternarSom: () => void
}

export const PreferenciasContexto = createContext<Preferencias | null>(null)

export function usePreferencias(): Preferencias {
  const valor = useContext(PreferenciasContexto)
  if (!valor) throw new Error('usePreferencias precisa estar dentro de <PreferenciasProvider>')
  return valor
}
