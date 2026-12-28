import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CHAVE_CONTEXTO, CHAVE_SOM, gravar, ler } from './armazenamento'
import { PreferenciasContexto, type Contexto } from './contexto'

function contextoInicial(): Contexto {
  // public/tema-inicial.js já aplicou o valor salvo no <html> antes de pintar.
  return document.documentElement.getAttribute('data-contexto') === 'claro' ? 'claro' : 'escuro'
}

function somInicial(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  return ler(CHAVE_SOM) === 'ligado'
}

export function PreferenciasProvider({ children }: { children: ReactNode }) {
  const [contexto, setContexto] = useState<Contexto>(contextoInicial)
  const [somLigado, setSomLigado] = useState<boolean>(somInicial)

  useEffect(() => {
    document.documentElement.setAttribute('data-contexto', contexto)
    const cor = getComputedStyle(document.documentElement).getPropertyValue('--cor-fundo').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', cor)
  }, [contexto])

  const alternarContexto = useCallback(() => {
    setContexto((atual) => {
      const novo = atual === 'escuro' ? 'claro' : 'escuro'
      gravar(CHAVE_CONTEXTO, novo)
      return novo
    })
  }, [])

  const alternarSom = useCallback(() => {
    setSomLigado((atual) => {
      gravar(CHAVE_SOM, atual ? 'mudo' : 'ligado')
      return !atual
    })
  }, [])

  const valor = useMemo(
    () => ({ contexto, alternarContexto, somLigado, alternarSom }),
    [contexto, alternarContexto, somLigado, alternarSom],
  )

  return <PreferenciasContexto value={valor}>{children}</PreferenciasContexto>
}
