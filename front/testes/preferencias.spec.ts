import { expect, test } from '@playwright/test'
import { semAbertura } from './apoio.ts'

test.skip(({ isMobile }) => isMobile, 'mesmos botões do desktop')
test.beforeEach(({ page }) => semAbertura(page))

test('o som começa mudo; tema, som e idioma ficam salvos', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Som off: ligar o som dos cliques' }).click()
  await page.getByRole('button', { name: 'Escuro: mudar para o tema claro' }).click()
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-contexto', 'claro')
  await expect(page.getByRole('button', { name: 'Sound on: turn click sounds off' })).toBeVisible()
  await expect(page.locator('main h1')).toBeVisible()
})

test('o post continua marcado como português com a interface em inglês', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pp:idioma', 'en'))
  await page.goto('/blog/duzentas-pessoas-no-mesmo-assento')
  await expect(page.locator('main h1')).toHaveAttribute('lang', 'pt-BR')
})

test('ligar o lock na bilheteria anuncia o resultado uma vez', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const demo = page.getByRole('group', { name: 'Simulação da bilheteria' })
  await expect(demo.getByRole('status')).toHaveText('')
  await demo.getByRole('switch', { name: 'Lock' }).press('Space')
  await expect(demo.getByRole('switch')).toHaveAttribute('aria-checked', 'true')
  await expect(demo.getByRole('status')).toHaveText(/1 vendido.*199 recusados.*lock segura a corrida/)
})

test('os currículos existem nos dois idiomas', async ({ request }) => {
  for (const idioma of ['pt', 'en']) {
    const resposta = await request.get(`/curriculo/pedro-pires-${idioma}.pdf`)
    expect(resposta.headers()['content-type']).toContain('pdf')
  }
})
