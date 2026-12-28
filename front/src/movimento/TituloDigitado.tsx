import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'
import { fimDoBoot } from './estado-boot'
import { useMovimentoReduzido } from './useMovimentoReduzido'
import { useVisto } from './useVisto'

const POR_LETRA = 28
const MINIMO = 240
const MAXIMO = 700

interface TituloDigitadoProps {
  /** Pedaços do título, cada um com a sua fonte (display e serif itálica). */
  partes: { texto: string; className?: string }[]
}

/**
 * Conteúdo de um título de seção que se digita ao entrar na tela, uma vez só.
 * Vai dentro do h1/h2. O texto inteiro está sempre no HTML: o que falta digitar fica
 * transparente, então nada muda de lugar e o leitor de tela lê a frase completa.
 */
export function TituloDigitado({ partes }: TituloDigitadoProps) {
  const reduzido = useMovimentoReduzido()
  const { ref, visto } = useVisto<HTMLSpanElement>(0.25)
  const [progresso, setProgresso] = useState(0)
  const total = partes.reduce((soma, p) => soma + p.texto.length, 0)

  useEffect(() => {
    if (!visto || reduzido) return
    const duracao = Math.min(MAXIMO, Math.max(MINIMO, total * POR_LETRA))
    let quadro = 0
    let ativo = true
    void fimDoBoot.then(() => {
      if (!ativo) return
      const inicio = performance.now()
      const passo = (agora: number) => {
        const p = Math.min(1, Math.max(0, (agora - inicio) / duracao))
        setProgresso(p)
        if (p < 1) quadro = requestAnimationFrame(passo)
      }
      quadro = requestAnimationFrame(passo)
    })
    return () => {
      ativo = false
      cancelAnimationFrame(quadro)
    }
    // Trocar o idioma muda o tamanho do texto, mas não digita de novo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visto, reduzido])

  const digitadas = reduzido ? total : Math.ceil(progresso * total)
  const comCursor = !reduzido && progresso > 0

  return partes.map(({ texto, className }, i) => {
    const antes = partes.slice(0, i).reduce((soma, p) => soma + p.texto.length, 0)
    const n = Math.min(texto.length, Math.max(0, digitadas - antes))
    const cursorAqui = comCursor && digitadas > antes && digitadas <= antes + texto.length
    return (
      <span key={i} ref={i === 0 ? ref : undefined} className={className}>
        {texto.slice(0, n)}
        {cursorAqui && <span aria-hidden className={cn('cursor-digitacao', progresso === 1 && 'cursor-digitacao-fim')} />}
        {n < texto.length && <span className="por-digitar">{texto.slice(n)}</span>}
        {i < partes.length - 1 && ' '}
      </span>
    )
  })
}
