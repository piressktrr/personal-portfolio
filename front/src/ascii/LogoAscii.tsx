import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { LOGO_ASCII } from './artes/logo'
import './ascii.css'

/** Logo PP em ASCII do rodapé. Monta uma vez, quando aparece na tela. Decorativo. */
export function LogoAscii({ className }: { className?: string }) {
  const ref = useRef<HTMLPreElement>(null)
  const [visto, setVisto] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const naTela = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return
        naTela.disconnect()
        setVisto(true)
      },
      { threshold: 0.4 },
    )
    naTela.observe(ref.current)
    return () => naTela.disconnect()
  }, [])

  return (
    <pre ref={ref} aria-hidden="true" data-visto={visto} className={cn('logo-ascii', className)}>
      {LOGO_ASCII.map((trechos, linha) => (
        <span key={linha} style={{ animationDelay: `${linha * 50}ms` }}>
          {trechos.map(([marca, texto], i) => (
            <span key={i} className={marca === 1 ? 'text-marca-1' : 'text-marca-2'}>
              {texto}
            </span>
          ))}
        </span>
      ))}
    </pre>
  )
}
