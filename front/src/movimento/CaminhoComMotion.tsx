import { LazyMotion, animate, domMin, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useRef, useState } from 'react'
import type { CaminhoComMotionProps, EstadoNo } from './CaminhoAnimado'
import { useNaTela } from './useNaTela'

type Ponto = { x: number; y: number }
interface Medida {
  vertical: boolean
  /** Centro de cada nó, relativo ao diagrama. */
  pontos: Ponto[]
}

/** Um nó a cada 800 ms; no fim, tudo fica concluído por 2 s antes de recomeçar. */
const S_POR_NO = 0.8
const S_NO_FIM = 2
/** Distância entre os três pacotes, em nós. */
const RASTRO = [0, 0.13, 0.26]

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

function pontoEm(pontos: Ponto[], posicao: number): Ponto {
  const p = limitar(posicao, 0, pontos.length - 1)
  const i = Math.min(pontos.length - 2, Math.floor(p))
  const [a, b] = [pontos[i], pontos[i + 1]]
  return { x: a.x + (b.x - a.x) * (p - i), y: a.y + (b.y - a.y) * (p - i) }
}

function calcularEstados(posicao: number, quantidade: number): EstadoNo[] {
  const ultimo = quantidade - 1
  return Array.from({ length: quantidade }, (_, i) => {
    if (posicao > i + 0.3 || (i === ultimo && posicao > ultimo - 0.04)) return 'concluido'
    if (posicao >= i - 0.3 && (i > 0 || posicao > 0.02)) return 'ativo'
    return 'inativo'
  })
}

export function CaminhoComMotion({ quantidade, pausado, children }: CaminhoComMotionProps) {
  const { ref, naTela } = useNaTela<HTMLDivElement>()
  const animacao = useRef<ReturnType<typeof animate>>(null)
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
        pontos: nos.map((r) => ({
          x: r.left - base.left + r.width / 2,
          y: r.top - base.top + r.height / 2,
        })),
      })
    }
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(caixa)
    return () => observador.disconnect()
  }, [quantidade, ref])

  useEffect(() => {
    const ultimo = quantidade - 1
    const controle = animate(posicao, [0, ultimo], {
      duration: ultimo * S_POR_NO,
      ease: 'linear',
      repeat: Infinity,
      repeatDelay: S_NO_FIM,
      autoplay: false,
    })
    animacao.current = controle
    return () => controle.stop()
  }, [posicao, quantidade])

  // Fora da tela também para; volta de onde estava.
  useEffect(() => {
    if (naTela && !pausado) animacao.current?.play()
    else animacao.current?.pause()
  }, [naTela, pausado])

  useMotionValueEvent(posicao, 'change', (p) => {
    const novos = calcularEstados(p, quantidade)
    setEstados((atuais) => (atuais.every((e, i) => e === novos[i]) ? atuais : novos))
  })

  return (
    <LazyMotion features={domMin} strict>
      <div ref={ref} className="caminho">
        {medida && <Pacotes key={String(medida.vertical)} medida={medida} posicao={posicao} />}
        {children(estados)}
      </div>
    </LazyMotion>
  )
}

interface PacotesProps {
  medida: Medida
  posicao: MotionValue<number>
}

function Pacotes({ medida, posicao }: PacotesProps) {
  const { pontos, vertical } = medida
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
