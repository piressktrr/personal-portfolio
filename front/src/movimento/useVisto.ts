import { useEffect, useRef, useState } from 'react'

/**
 * Avisa quando o elemento apareceu na tela pela primeira vez. Rolar de volta não repete.
 * Sem IntersectionObserver, conta como visto na hora: nada fica escondido.
 */
export function useVisto<T extends Element>(fracao = 0.15) {
  const ref = useRef<T>(null)
  const [visto, setVisto] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const alvo = ref.current
    if (!alvo || visto) return
    // Elemento mais alto que a tela nunca chega à fração pedida: limita pela altura visível.
    const limite = Math.min(fracao, (window.innerHeight * 0.5) / Math.max(1, alvo.getBoundingClientRect().height))
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) setVisto(true)
      },
      { threshold: limite },
    )
    observador.observe(alvo)
    return () => observador.disconnect()
  }, [fracao, visto])

  return { ref, visto }
}
