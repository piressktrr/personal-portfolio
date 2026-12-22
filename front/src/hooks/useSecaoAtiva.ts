import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import type { IdSecao } from '@/dados/navegacao'

/**
 * Scroll spy do menu: a seção ativa é a última cujo topo já passou de 40% da altura
 * da tela. Só observa na página principal; nas outras páginas devolve null.
 */
export function useSecaoAtiva(ids: readonly IdSecao[]): IdSecao | null {
  const { pathname } = useLocation()
  const [ativa, setAtiva] = useState<IdSecao | null>(null)

  useEffect(() => {
    if (pathname !== '/') return
    let quadro = 0

    const medir = () => {
      quadro = 0
      const linha = window.innerHeight * 0.4
      let atual: IdSecao | null = null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= linha) atual = id
      }
      setAtiva(atual)
    }
    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(medir)
    }

    agendar()
    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
    }
  }, [ids, pathname])

  return pathname === '/' ? ativa : null
}
