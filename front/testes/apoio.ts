import type { Page } from '@playwright/test'

export const PAGINAS = {
  inicio: '/',
  sobre: '/sobre',
  blog: '/blog',
  post: '/blog/duzentas-pessoas-no-mesmo-assento',
  'não encontrada': '/nao-existe',
  'erro do servidor': '/erro?codigo=502',
}

/** Entra como quem já viu a abertura nesta sessão. */
export async function semAbertura(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem('pp:boot-visto', '1'))
}

/** Rola a página inteira, para tudo que surge ao rolar aparecer. */
export async function rolarTudo(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((ok) => setTimeout(ok, 60))
    }
  })
}
