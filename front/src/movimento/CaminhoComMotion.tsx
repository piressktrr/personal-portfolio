import { LazyMotion, domMin, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CaminhoAnimadoProps, EstadoNo } from './CaminhoAnimado'

type Ponto = { x: number; y: number }
interface Medida {
  vertical: boolean
  /** Centro de cada nó, relativo ao diagrama. */
  pontos: Ponto[]
  altura: number
}

/** No máximo um nó a cada 800 ms, mesmo com rolagem rápida. */
const MS_POR_NO = 800
const SUAVIZACAO = 200
/** Distância entre os três pacotes, em nós. */
const RASTRO = [0, 0.13, 0.26]

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

function pontoEm(pontos: Ponto[], posicao: number): Ponto {
  const p = limitar(posicao, 0, pontos.length - 1)
  const i = Math.min(pontos.length - 2, Math.floor(p))
  const [a, b] = [pontos[i], pontos[i + 1]]
  return { x: a.x + (b.x - a.x) * (p - i), y: a.y + (b.y - a.y) * (p - i) }
}

/** Em qual nó (com fração) está um ponto y do diagrama em coluna. */
function nosAteY(pontos: Ponto[], y: number): number {
  if (y <= pontos[0].y) return 0
  for (let i = 1; i < pontos.length; i++) {
    if (y < pontos[i].y) return i - 1 + (y - pontos[i - 1].y) / (pontos[i].y - pontos[i - 1].y)
  }
  return pontos.length - 1
}

function calcularEstados(posicao: number, quantidade: number): EstadoNo[] {
  const ultimo = quantidade - 1
  return Array.from({ length: quantidade }, (_, i) => {
    if (posicao > i + 0.3 || (i === ultimo && posicao > ultimo - 0.04)) return 'concluido'
    if (posicao >= i - 0.3 && (i > 0 || posicao > 0.02)) return 'ativo'
    return 'inativo'
  })
}

export function CaminhoComMotion({ quantidade, children }: CaminhoAnimadoProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [medida, setMedida] = useState<Medida | null>(null)
  const [estados, setEstados] = useState<EstadoNo[]>(() => calcularEstados(0, quantidade))
  const posicao = useMotionValue(0)

  useEffect(() => {
    const caixa = ref.current
    if (!caixa) return
    const medir = () => {
      const base = caixa.getBoundingClientRect()
      const nos = [...caixa.querySelectorAll('[data-no-deploy]')].map((no) => no.getBoundingClientRect())
      if (nos.length < 2) return setMedida(null)
      const vertical = nos[nos.length - 1].top - nos[0].top > nos[0].height / 2
      setMedida({
        vertical,
        altura: base.height,
        pontos: nos.map((r) => ({
          x: vertical ? r.left - base.left + Math.min(30, r.width / 2) : r.left - base.left + r.width / 2,
          y: r.top - base.top + r.height / 2,
        })),
      })
    }
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(caixa)
    return () => observador.disconnect()
  }, [quantidade])

  useMotionValueEvent(posicao, 'change', (p) => {
    const novos = calcularEstados(p, quantidade)
    setEstados((atuais) => (atuais.every((e, i) => e === novos[i]) ? atuais : novos))
  })

  return (
    <LazyMotion features={domMin} strict>
      <div ref={ref} className="caminho">
        {medida && <Pacotes key={String(medida.vertical)} medida={medida} posicao={posicao} caixa={ref} />}
        {children(estados)}
      </div>
    </LazyMotion>
  )
}

interface PacotesProps {
  medida: Medida
  posicao: MotionValue<number>
  caixa: React.RefObject<HTMLDivElement | null>
}

function Pacotes({ medida, posicao, caixa }: PacotesProps) {
  const { pontos, vertical, altura } = medida
  const { scrollYProgress } = useScroll({
    target: caixa,
    // Em linha: do diagrama a 85% da tela até 20%. Em coluna: acompanha um ponto a 62%.
    offset: vertical ? ['start 0.62', 'end 0.62'] : ['start 0.85', 'start 0.2'],
  })

  const quadro = useRef(0)
  const perseguir = useCallback(() => {
    if (quadro.current) return
    let antes = performance.now()
    const passo = (agora: number) => {
      const dt = limitar(agora - antes, 0, 50)
      antes = agora
      const p = scrollYProgress.get()
      const alvo = vertical ? nosAteY(pontos, p * altura) : p * (pontos.length - 1)
      const falta = alvo - posicao.get()
      const teto = dt / MS_POR_NO
      const chegou = Math.abs(falta) < 0.002
      posicao.set(chegou ? alvo : posicao.get() + limitar(falta * (1 - Math.exp(-dt / SUAVIZACAO)), -teto, teto))
      quadro.current = chegou ? 0 : requestAnimationFrame(passo)
    }
    quadro.current = requestAnimationFrame(passo)
  }, [altura, pontos, posicao, scrollYProgress, vertical])

  useMotionValueEvent(scrollYProgress, 'change', perseguir)
  useEffect(() => {
    perseguir()
    return () => {
      cancelAnimationFrame(quadro.current)
      quadro.current = 0
    }
  }, [perseguir])

  const inicio = pontos[0]
  const fim = pontos[pontos.length - 1]
  const preenchido = useTransform(posicao, (p) => {
    const atual = pontoEm(pontos, p)
    return vertical ? (atual.y - inicio.y) / (fim.y - inicio.y) : (atual.x - inicio.x) / (fim.x - inicio.x)
  })

  return (
    <div aria-hidden className="caminho-fundo">
      <div
        className="caminho-trilho"
        style={
          vertical
            ? { left: inicio.x - 1, top: inicio.y, width: 2, height: fim.y - inicio.y }
            : { left: inicio.x, top: inicio.y - 1, width: fim.x - inicio.x, height: 2 }
        }
      >
        <m.div className="caminho-feito" style={vertical ? { scaleY: preenchido } : { scaleX: preenchido }} />
      </div>
      {RASTRO.map((atraso, i) => (
        <Pacote key={atraso} indice={i} atraso={atraso} posicao={posicao} pontos={pontos} />
      ))}
    </div>
  )
}

interface PacoteProps {
  indice: number
  atraso: number
  posicao: MotionValue<number>
  pontos: Ponto[]
}

function Pacote({ indice, atraso, posicao, pontos }: PacoteProps) {
  const x = useTransform(posicao, (p) => pontoEm(pontos, p - atraso).x)
  const y = useTransform(posicao, (p) => pontoEm(pontos, p - atraso).y)
  return <m.span className="caminho-pacote" style={{ x, y, scale: 1 - indice * 0.22, opacity: 1 - indice * 0.33 }} />
}
