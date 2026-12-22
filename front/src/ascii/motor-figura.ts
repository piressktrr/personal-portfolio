import { COLUNAS, LINHAS, MASCOTES, type Mascote } from './artes/mascotes'

/** Largura do caractere da Share Tech Mono, em em. A arte foi calibrada para essa fonte. */
const AVANCO = 0.54
const FONTE = '"Share Tech Mono", ui-monospace, monospace'
const RUIDO = '.:-=+*#%@/\\|'
const DURACAO_RUIDO = 160

/** Tempos em ms (DESIGN.md, seção 6). */
const MONTAR = 1600
const FICAR = 7000
const DESMONTAR = 500

/** Reação ao ponteiro, em px, para a figura na largura de projeto. */
const RAIO = 64
const FORCA = 15
const LARGURA_PROJETO = 363

type Fase = 'esperando' | 'montando' | 'parada' | 'desmontando'

interface Celula {
  c: string
  x: number
  y: number
  dx: number
  dy: number
  vx: number
  vy: number
  luz: number
  /** Momento de entrada e de saída, de 0 a 1. */
  entra: number
  sai: number
}

function embaralhar<T>(lista: T[]): T[] {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[lista[i], lista[j]] = [lista[j], lista[i]]
  }
  return lista
}

function criarCelulas(nome: Mascote): Celula[] {
  const celulas: Celula[] = []
  MASCOTES[nome].forEach((linha, y) => {
    for (let x = 0; x < linha.length; x++) {
      if (linha[x] === ' ') continue
      celulas.push({ c: linha[x], x, y, dx: 0, dy: 0, vx: 0, vy: 0, luz: 0, entra: 0, sai: Math.random() })
    }
  })
  // Entra na ordem de leitura, com um leve desalinho.
  celulas.forEach((p, i) => {
    p.entra = Math.min(1, Math.max(0, i / celulas.length + (Math.random() - 0.5) * 0.12))
  })
  return celulas
}

/**
 * Desenha os mascotes no canvas: monta caractere por caractere, reage ao ponteiro e troca sozinho.
 * Fora da tela nada roda; com movimento reduzido fica um mascote pronto e parado.
 *
 * @param quando resolve quando a figura pode começar (fim do boot). Sem ela, começa na hora.
 * @returns função que desliga tudo.
 */
export function iniciarFigura(
  alvo: HTMLElement,
  tela: HTMLCanvasElement,
  quando?: Promise<unknown>,
): () => void {
  const contexto = tela.getContext('2d')
  if (!contexto) return () => {}
  const g = contexto

  const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)')
  const eventos = new AbortController()

  let fila: Mascote[] = []
  let atual: Mascote | null = null
  let celulas: Celula[] = []
  let fase: Fase = 'esperando'
  let inicioFase = 0
  let quadro = 0
  let espera: number | undefined
  let visivel = true
  let largura = 0
  let altura = 0
  let corpo = 0
  let ponteiro: { x: number; y: number } | null = null
  let corBase = ''
  let corLuz = ''

  /** Saco embaralhado: passa por todos antes de repetir, e nunca o mesmo duas vezes seguidas. */
  function sortear() {
    if (fila.length === 0) {
      fila = embaralhar(Object.keys(MASCOTES) as Mascote[])
      if (fila[0] === atual) fila.push(fila.shift()!)
    }
    atual = fila.shift()!
    celulas = criarCelulas(atual)
    tela.dataset.mascote = atual
  }

  function lerCores() {
    const estilo = getComputedStyle(alvo)
    corBase = estilo.getPropertyValue('--cor-figura').trim()
    corLuz = estilo.getPropertyValue('--cor-figura-luz').trim() || estilo.getPropertyValue('--cor-texto').trim()
  }

  function medir() {
    largura = alvo.clientWidth
    if (!largura) return
    corpo = largura / (COLUNAS * AVANCO)
    altura = corpo * LINHAS
    const densidade = Math.min(window.devicePixelRatio || 1, 2)
    tela.width = Math.round(largura * densidade)
    tela.height = Math.round(altura * densidade)
    g.setTransform(densidade, 0, 0, densidade, 0, 0)
    pintar(performance.now())
  }

  /** Desenha um quadro. Devolve true se ainda há algo se mexendo. */
  function pintar(agora: number): boolean {
    if (!largura || fase === 'esperando') return false
    const avanco = corpo * AVANCO
    const t = agora - inicioFase
    const raio = RAIO * Math.max(0.6, largura / LARGURA_PROJETO)
    let mexe = fase !== 'parada'

    g.clearRect(0, 0, largura, altura)
    g.font = `${corpo}px ${FONTE}`
    g.textBaseline = 'middle'
    g.textAlign = 'center'

    for (const p of celulas) {
      let c = p.c
      if (fase === 'montando') {
        const d = t - p.entra * (MONTAR - DURACAO_RUIDO)
        if (d < 0) continue
        if (d < DURACAO_RUIDO) c = RUIDO[(p.x * 7 + p.y * 13 + Math.floor(d / 40) * 5) % RUIDO.length]
      } else if (fase === 'desmontando' && t > p.sai * DESMONTAR) {
        continue
      }

      const x = (p.x + 0.5) * avanco
      const y = (p.y + 0.5) * corpo
      let forcaX = 0
      let forcaY = 0
      let luzAlvo = 0
      if (ponteiro) {
        const ex = x - ponteiro.x
        const ey = y - ponteiro.y
        const distancia = Math.hypot(ex, ey) || 1
        if (distancia < raio) {
          const k = 1 - distancia / raio
          forcaX = (ex / distancia) * k * FORCA
          forcaY = (ey / distancia) * k * FORCA
          luzAlvo = Math.min(1, k * 2)
        }
      }
      // Mola: puxa cada caractere de volta ao lugar.
      p.vx = (p.vx + (forcaX - p.dx) * 0.16) * 0.72
      p.vy = (p.vy + (forcaY - p.dy) * 0.16) * 0.72
      p.dx += p.vx
      p.dy += p.vy
      p.luz += (luzAlvo - p.luz) * 0.2
      if (Math.abs(p.vx) + Math.abs(p.vy) > 0.02 || Math.abs(luzAlvo - p.luz) > 0.02) mexe = true

      g.fillStyle = p.luz > 0.35 ? corLuz : corBase
      g.fillText(c, x + p.dx, y + p.dy)
    }
    return mexe
  }

  function rodar() {
    if (!quadro) quadro = requestAnimationFrame(laco)
  }

  function laco(agora: number) {
    quadro = 0
    if (!visivel) return
    const mexe = pintar(agora)
    const t = agora - inicioFase
    if (fase === 'montando' && t >= MONTAR) {
      fase = 'parada'
      agendarTroca()
    } else if (fase === 'desmontando' && t >= DESMONTAR) {
      sortear()
      fase = 'montando'
      inicioFase = agora
    }
    if (mexe) rodar()
  }

  function agendarTroca() {
    window.clearTimeout(espera)
    if (!visivel || movimentoReduzido.matches) return
    espera = window.setTimeout(() => {
      // Com o ponteiro em cima não troca: a pessoa está brincando com a figura.
      if (ponteiro) return agendarTroca()
      fase = 'desmontando'
      inicioFase = performance.now()
      rodar()
    }, FICAR)
  }

  function comecar() {
    if (eventos.signal.aborted || fase !== 'esperando') return
    fase = movimentoReduzido.matches ? 'parada' : 'montando'
    inicioFase = performance.now()
    rodar()
  }

  function moverPonteiro(e: PointerEvent) {
    if (movimentoReduzido.matches) return
    const caixa = tela.getBoundingClientRect()
    ponteiro = { x: e.clientX - caixa.left, y: e.clientY - caixa.top }
    rodar()
  }
  function soltarPonteiro() {
    ponteiro = null
    rodar()
  }

  const { signal } = eventos
  alvo.addEventListener('pointermove', moverPonteiro, { signal })
  alvo.addEventListener('pointerdown', moverPonteiro, { signal })
  alvo.addEventListener('pointerleave', soltarPonteiro, { signal })
  alvo.addEventListener('pointercancel', soltarPonteiro, { signal })
  alvo.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && soltarPonteiro(), { signal })
  movimentoReduzido.addEventListener(
    'change',
    () => {
      window.clearTimeout(espera)
      if (fase === 'esperando') return
      // Troca de preferência no meio do caminho: deixa a figura pronta.
      fase = 'parada'
      ponteiro = null
      rodar()
      agendarTroca()
    },
    { signal },
  )

  const tamanho = new ResizeObserver(medir)
  tamanho.observe(alvo)

  const naTela = new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting
    if (!visivel) return window.clearTimeout(espera)
    rodar()
    if (fase === 'parada') agendarTroca()
  })
  naTela.observe(alvo)

  const tema = new MutationObserver(() => {
    lerCores()
    rodar()
  })
  tema.observe(document.documentElement, { attributes: true, attributeFilter: ['data-contexto', 'data-tema'] })

  sortear()
  lerCores()
  medir()
  // A fonte precisa estar carregada: o canvas não redesenha sozinho quando ela chega.
  void Promise.allSettled([document.fonts.load(`10px ${FONTE}`), movimentoReduzido.matches ? undefined : quando]).then(comecar)

  return () => {
    eventos.abort()
    window.clearTimeout(espera)
    cancelAnimationFrame(quadro)
    tamanho.disconnect()
    naTela.disconnect()
    tema.disconnect()
  }
}
