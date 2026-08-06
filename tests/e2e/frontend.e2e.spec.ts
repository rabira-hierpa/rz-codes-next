import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('homepage renders portfolio shell and hero', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveTitle(/Rz Codes/)
    await expect(page.locator('h1').first()).toHaveText('Rabra Hierpa')
    await expect(page.getByRole('navigation')).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()
  })
})
