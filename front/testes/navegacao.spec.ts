import { expect, test } from '@playwright/test'
import { semAbertura } from './apoio.ts'

const SECOES = ['sobre', 'stack', 'projetos', 'formacao', 'experiencia', 'principios', 'github', 'infraestrutura', 'contato']

test('a abertura roda uma vez por sessão e dá para pular', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.boot')).toBeVisible()
  await page.getByRole('button', { name: 'Pular' }).click()
  await expect(page.locator('.boot')).toHaveCount(0)
  await page.reload()
  await expect(page.locator('main h1')).toBeVisible()
  await expect(page.locator('.boot')).toHaveCount(0)
})

test.describe('desktop', () => {
  test.skip(({ isMobile }) => isMobile)
  test.beforeEach(({ page }) => semAbertura(page))

  test('o primeiro Tab pula para o conteúdo', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('main h1')).toBeVisible()
    await page.keyboard.press('Tab')
    const pular = page.getByRole('link', { name: 'Pular para o conteúdo' })
    await expect(pular).toBeFocused()
    await page.keyboard.press('Enter')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Ver projetos' })).toBeFocused()
  })

  test('cada item do menu leva à seção, abaixo do menu fixo, e fica marcado', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/blog')
    const menu = page.getByRole('navigation', { name: 'Seções do portfólio' })
    await expect(menu.locator('[aria-current]')).toHaveCount(0)
    for (const [i, id] of SECOES.entries()) {
      await menu.getByRole('link').nth(i).click()
      const alturaMenu = await page.locator('body header').first().evaluate((e) => e.getBoundingClientRect().height)
      await expect
        .poll(() => page.locator(`#${id}`).evaluate((e) => e.getBoundingClientRect().top), { message: id })
        .toBeGreaterThanOrEqual(alturaMenu - 2)
      await expect(menu.locator('[aria-current="location"]')).toHaveAttribute('href', `/#${id}`)
    }
    await page.evaluate(() => window.scrollTo(0, 0))
    await expect(menu.locator('[aria-current]')).toHaveCount(0)
  })

  test('clicar de novo no mesmo item volta para a seção', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const item = page.getByRole('navigation', { name: 'Seções do portfólio' }).getByRole('link', { name: /Stack/ })
    await item.click()
    await expect(page.locator('#stack')).toBeInViewport()
    await page.evaluate(() => window.scrollTo(0, 0))
    await item.click()
    await expect(page.locator('#stack')).toBeInViewport({ ratio: 0.5 })
  })

  test('trocar de página leva o foco para o título e muda a aba', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Trajetória', exact: true }).click()
    await expect(page.locator('main h1')).toBeFocused()
    await expect(page).toHaveTitle('Trajetória · Pedro Pires')
  })
})

test.describe('celular', () => {
  test.skip(({ isMobile }) => !isMobile)
  test.beforeEach(({ page }) => semAbertura(page))

  test('o menu prende o foco, fecha com Esc e devolve o foco', async ({ page }) => {
    await page.goto('/')
    const abrir = page.getByRole('button', { name: 'Abrir menu' })
    await abrir.focus()
    await page.keyboard.press('Enter')
    const menu = page.getByRole('dialog')
    await expect(menu).toBeVisible()
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press('Tab')
      expect(await menu.evaluate((e) => e.contains(document.activeElement))).toBe(true)
    }
    await page.keyboard.press('Escape')
    await expect(menu).toHaveCount(0)
    await expect(abrir).toBeFocused()
  })

  test('um item do menu fecha o menu e leva à seção', async ({ page }) => {
    await page.goto('/sobre')
    await page.getByRole('button', { name: 'Abrir menu' }).click()
    await page.getByRole('dialog').getByRole('link', { name: /GitHub/ }).click()
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect
      .poll(() => page.locator('#github').evaluate((e) => Math.round(e.getBoundingClientRect().top)))
      .toBeLessThan(120)
    await expect(page.locator('#github')).toBeFocused()
    await page.getByRole('button', { name: 'Abrir menu' }).click()
    await expect(page.getByRole('dialog').locator('[aria-current="location"]')).toHaveAttribute('href', '/#github')
  })

  test('o heatmap abre nas semanas recentes e rola pelo teclado', async ({ page }) => {
    await page.goto('/#github')
    const area = page.getByRole('region', { name: 'Mapa de contribuições' })
    await area.focus()
    const antes = await area.evaluate((e) => e.scrollLeft)
    expect(antes).toBeGreaterThan(0)
    await page.keyboard.press('ArrowLeft')
    await expect.poll(() => area.evaluate((e) => e.scrollLeft)).toBeLessThan(antes)
  })
})
