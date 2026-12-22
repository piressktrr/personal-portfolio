import { movimentoReduzido } from './useMovimentoReduzido'

const CHAVE_SESSAO = 'pp:boot-visto'
/** Se a página já demorou mais que isto para carregar, o boot só atrasaria mais. */
const CARGA_MAXIMA = 3000

let decisao: boolean | null = null
let resolver: () => void = () => {}

/**
 * Resolve quando o boot termina, ou assim que se decide que não vai haver boot.
 * A figura do topo e os títulos esperam por ela para começar.
 */
export const fimDoBoot = new Promise<void>((ok) => {
  resolver = ok
  // Rede de segurança: se o <Boot> não montar ou falhar, os títulos não ficam presos invisíveis.
  setTimeout(ok, 8000)
})

function deveRodar(): boolean {
  if (movimentoReduzido() || performance.now() > CARGA_MAXIMA) return false
  if (window.location.pathname !== '/' || window.location.hash) return false
  try {
    if (sessionStorage.getItem(CHAVE_SESSAO)) return false
    sessionStorage.setItem(CHAVE_SESSAO, '1')
    return true
  } catch {
    // Sem sessionStorage não dá para saber se já passou: melhor não repetir a cada visita.
    return false
  }
}

/** Decide uma vez por carregamento. Entrar por outra página e ir para o início depois não dispara o boot. */
export function decidirBoot(): boolean {
  if (decisao === null) {
    decisao = deveRodar()
    if (!decisao) resolver()
  }
  return decisao
}

export function terminarBoot() {
  decisao = false
  resolver()
}
