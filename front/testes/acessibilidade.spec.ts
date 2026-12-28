import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { PAGINAS, rolarTudo, semAbertura } from './apoio.ts'

for (const tema of ['escuro', 'claro'] as const) {
  for (const [nome, endereco] of Object.entries(PAGINAS)) {
    test(`${nome} no tema ${tema} passa no axe (WCAG 2 A e AA)`, async ({ page }) => {
      await semAbertura(page)
      await page.addInitScript((t) => localStorage.setItem('pp:contexto', t), tema)
      await page.goto(endereco)
      await expect(page.locator('main h1')).toHaveCount(1)
      await rolarTudo(page)
      await page.waitForTimeout(1200) // fim das transições de entrada
      const { violations } = await new AxeBuilder({ page })
        .exclude('.logo-ascii') // logotipo decorativo: a WCAG 1.4.3 não exige contraste, e a onda de brilho o reduz por instantes
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze()
      expect(violations.map((v) => ({ regra: v.id, onde: v.nodes.map((n) => n.target.join(' ')) }))).toEqual([])
    })
  }
}

test('nenhuma página rola para o lado a 320px (zoom de 400%)', async ({ page }) => {
  await semAbertura(page)
  await page.setViewportSize({ width: 320, height: 640 })
  for (const endereco of Object.values(PAGINAS)) {
    await page.goto(endereco)
    await expect(page.locator('main h1')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth), endereco).toBeLessThanOrEqual(320)
  }
})

test('com movimento reduzido, tudo já aparece pronto', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('main h1')).toBeVisible()
  await expect(page.locator('.boot')).toHaveCount(0)
  await expect(page.locator('.por-digitar')).toHaveCount(0)
  await expect(page.locator('[data-no-deploy][data-estado="concluido"]')).toHaveCount(7)
  for (const bloco of await page.locator('.surgir').all()) await expect(bloco).toHaveCSS('opacity', '1')
  await expect(page.getByText('201 · 2 vendidos')).toBeVisible()
})
