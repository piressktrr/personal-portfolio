import { expect, test } from '@playwright/test'
import { semAbertura } from './apoio.ts'

test.skip(({ isMobile }) => isMobile, 'tamanhos de notebook e monitor')

for (const [width, height] of [[1280, 640], [1366, 641], [1366, 680], [1440, 790], [1536, 730], [1920, 950]]) {
  test(`em ${width}x${height}, os botões do topo aparecem sem rolar`, async ({ page }) => {
    await semAbertura(page)
    await page.setViewportSize({ width, height })
    await page.goto('/')
    for (const nome of ['Ver projetos', /^Baixar currículo/]) {
      await expect(page.locator('main section').first().getByRole('link', { name: nome })).toBeInViewport({ ratio: 1 })
    }
  })
}
