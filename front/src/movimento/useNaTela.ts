import { useEffect, useRef, useState } from 'react'

/** true enquanto o elemento está na tela: pausa o que roda sem parar quando ninguém vê. */
export function useNaTela<T extends Element>() {
  const ref = useRef<T>(null)
  const [naTela, setNaTela] = useState(false)

  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return
    const observador = new IntersectionObserver((entradas) => setNaTela(entradas[entradas.length - 1].isIntersecting))
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  return { ref, naTela }
}
