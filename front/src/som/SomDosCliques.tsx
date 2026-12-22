import { useEffect, useRef } from 'react'
import { usePreferencias } from '@/preferencias/contexto'
import { tocar } from './tocar'

/**
 * Um ouvinte só para o site inteiro: todo link, botão e interruptor ganha som sem mexer
 * no componente. Hover, rolagem e carregamento nunca fazem barulho.
 */
export function SomDosCliques() {
  const { somLigado } = usePreferencias()
  const ligado = useRef(somLigado)

  useEffect(() => {
    ligado.current = somLigado
  }, [somLigado])

  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return
      const alvo = e.target.closest('a, button')
      if (!alvo) return
      const som = alvo.getAttribute('role') === 'switch' ? 'interruptor' : 'clique'
      // Depois do React atualizar: ligar o som já toca, desligar fica em silêncio.
      setTimeout(() => ligado.current && tocar(som))
    }
    document.addEventListener('click', aoClicar)
    return () => document.removeEventListener('click', aoClicar)
  }, [])

  return null
}
