import { expect, test } from '@playwright/test'
import path from 'node:path'

test('the production build loads at the Pages base path and completes a game', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => {
    if (response.url().startsWith('http://127.0.0.1:4187/') && !response.ok()) {
      errors.push(`${response.status()} ${response.url()}`)
    }
  })

  await page.addInitScript(() => { Math.random = () => 0 })
  await page.route('https://fonts.googleapis.com/**', route => route.fulfill({ body: '', contentType: 'text/css' }))
  // Keep the smoke test independent of Wikimedia availability and rate limits.
  await page.route('https://upload.wikimedia.org/**', route => route.fulfill({
    path: path.resolve('src', 'assets', 'artFrame.jpg'),
    contentType: 'image/jpeg',
  }))

  await page.goto('./')
  await expect(page.getByRole('heading', { name: 'Pixle' })).toBeVisible()
  await expect(page.locator('svg.logo')).toBeVisible()
  await expect(page.locator('canvas')).toBeVisible()
  await expect(page.getByRole('progressbar')).toHaveCount(0)
  expect(await page.locator('canvas').evaluate(canvas => canvas instanceof HTMLCanvasElement && canvas.width > 0)).toBe(true)

  const input = page.getByRole('combobox', { name: 'Artwork name' })
  await input.fill('David')
  await page.getByRole('option', { name: 'David', exact: true }).click()
  await page.getByRole('button', { name: 'Guess', exact: true }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'close', exact: true }).click()
  await expect(page.getByAltText('David', { exact: true })).toBeVisible()
  await expect(page.locator('canvas')).toBeHidden()
  await expect(input).toBeDisabled()
  await expect(page.getByRole('button', { name: 'Guess', exact: true })).toBeDisabled()
  await expect(page.getByRole('button', { name: 'Skip', exact: true })).toBeDisabled()
  expect(errors).toEqual([])
})
