import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Menu } from '@/componentes/layout/Menu'
import { PularParaConteudo } from '@/componentes/layout/PularParaConteudo'
import { Rodape } from '@/componentes/layout/Rodape'
import { Boot, Crt, movimentoReduzido } from '@/movimento'
import { SomDosCliques } from '@/som/SomDosCliques'

/**
 * Leva até a âncora (/#projetos), mesmo clicando de novo no mesmo item; o scroll-padding
 * desconta o menu. O foco vai junto, para o próximo Tab continuar dali.
 */
function useRolarParaAncora() {
  const { hash, key } = useLocation()
  useEffect(() => {
    if (!hash) return
    const alvo = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!alvo) return
    alvo.scrollIntoView({ behavior: movimentoReduzido() ? 'auto' : 'smooth', block: 'start' })
    alvo.focus({ preventScroll: true })
  }, [hash, key])
}

/** Ao trocar de página, o foco vai para o título: o leitor de tela anuncia onde a pessoa está. */
function useFocarTitulo() {
  const { pathname, hash } = useLocation()
  const anterior = useRef(pathname)
  useEffect(() => {
    if (anterior.current === pathname) return
    anterior.current = pathname
    if (hash) return
    const titulo = document.querySelector<HTMLElement>('main h1')
    if (!titulo) return
    titulo.tabIndex = -1
    titulo.focus({ preventScroll: true })
  }, [pathname, hash])
}

/** Moldura de todas as páginas: abertura, pular para o conteúdo, menu fixo, página, rodapé, CRT e som. */
export function Layout() {
  useRolarParaAncora()
  useFocarTitulo()
  return (
    <>
      <Boot />
      <PularParaConteudo />
      <Menu />
      <main id="conteudo" tabIndex={-1} className="pt-[74px] outline-none lg:pt-[125px]">
        <Outlet />
      </main>
      <Rodape />
      <Crt />
      <SomDosCliques />
      <ScrollRestoration getKey={(local) => (local.hash ? local.key : local.pathname)} />
    </>
  )
}
