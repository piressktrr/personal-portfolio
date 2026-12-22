import { expect, test, type Locator } from '@playwright/test'
import { semAbertura } from './apoio.ts'

test.beforeEach(({ page }) => semAbertura(page))

const progresso = (linha: Locator) => linha.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).toString())

test('o caminho do deploy roda sozinho, recomeça e pausa', async ({ page }) => {
  await page.goto('/')
  const botao = page.getByRole('button', { name: 'Pausar: Animação do caminho do deploy' })
  await botao.scrollIntoViewIfNeeded()
  const nos = page.locator('[data-no-deploy]')
  await expect(nos.last()).toHaveAttribute('data-estado', 'inativo') // antes da Motion chegar, tudo aparece concluído
  await expect(nos.last()).toHaveAttribute('data-estado', 'concluido', { timeout: 9000 })
  await expect(nos.last()).toHaveAttribute('data-estado', 'inativo', { timeout: 9000 })
  await expect(nos.nth(2)).toHaveAttribute('data-estado', 'ativo', { timeout: 9000 })

  await botao.click()
  const linha = page.locator('.caminho-feito')
  await page.waitForTimeout(100) // último quadro já em andamento
  const parado = await progresso(linha)
  await page.waitForTimeout(700)
  expect(await progresso(linha)).toBe(parado)
  await page.getByRole('button', { name: 'Continuar: Animação do caminho do deploy' }).click()
  await expect.poll(() => progresso(linha)).not.toBe(parado)
})

test('a logo do rodapé roda sem parar e, pausada, fica inteira', async ({ page }) => {
  await page.goto('/blog')
  const botao = page.getByRole('button', { name: 'Pausar: Animação da logo' })
  await botao.scrollIntoViewIfNeeded()
  const linha = page.locator('.logo-ascii > span').first()
  await expect(linha).toHaveCSS('animation-iteration-count', 'infinite')
  await botao.click()
  await expect(linha).toHaveCSS('animation-name', 'none')
})

test('com movimento reduzido, nada roda e não há botão de pausa', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('.logo-ascii').scrollIntoViewIfNeeded()
  await expect(page.locator('.logo-ascii > span').first()).toHaveCSS('animation-name', 'none')
  await expect(page.getByRole('button', { name: /^Pausar/ })).toHaveCount(0)
})
