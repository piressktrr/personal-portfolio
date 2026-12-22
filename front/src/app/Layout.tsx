import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Menu } from '@/componentes/layout/Menu'
import { PularParaConteudo } from '@/componentes/layout/PularParaConteudo'
import { Rodape } from '@/componentes/layout/Rodape'

/** Leva até a âncora (/#projetos) depois de trocar de rota; o scroll-padding desconta o menu. */
function useRolarParaAncora() {
  const { hash, pathname } = useLocation()
  useEffect(() => {
    if (!hash) return
    const alvo = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!alvo) return
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    alvo.scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth', block: 'start' })
  }, [hash, pathname])
}

/** Moldura de todas as páginas: pular para o conteúdo, menu fixo, página e rodapé. */
export function Layout() {
  useRolarParaAncora()
  return (
    <>
      <PularParaConteudo />
      <Menu />
      <main id="conteudo" tabIndex={-1} className="pt-[74px] outline-none lg:pt-[125px]">
        <Outlet />
      </main>
      <Rodape />
      <ScrollRestoration getKey={(local) => (local.hash ? local.key : local.pathname)} />
    </>
  )
}
