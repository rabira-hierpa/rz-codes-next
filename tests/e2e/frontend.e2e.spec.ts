import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('homepage renders portfolio shell', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveTitle(/Rz Codes/)

    const heading = page.locator('h1').first()
    await expect(heading).toHaveText('Rabra Hierpa')
  })
})
