import { test, expect } from '@playwright/test'

const routes: { path: string; heading: RegExp }[] = [
  { path: '/apps', heading: /Crafting Digital/i },
  { path: '/projects', heading: /Mapping the/i },
  { path: '/designs', heading: /Graphic Design/i },
  { path: '/about', heading: /Hi, I'm\s*Rabra Hierpa/i },
  { path: '/my-journey', heading: /My\s*Journey/i },
]

test.describe('Portfolio routes', () => {
  for (const route of routes) {
    test(`${route.path} renders shell and heading`, async ({ page }) => {
      const response = await page.goto(route.path)
      expect(response?.ok()).toBeTruthy()
      await expect(page.getByRole('navigation')).toBeVisible()
      await expect(page.getByRole('contentinfo')).toBeVisible()
      await expect(page.locator('h1').first()).toHaveText(route.heading)
      await expect(page.getByRole('heading', { name: /let'?s work together/i })).toBeVisible()
    })
  }

  test('unknown path renders not-found experience', async ({ page }) => {
    const response = await page.goto('/this-route-should-404')
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('navigation')).toBeVisible()
    await expect(page.getByRole('heading', { name: /Lost link/i })).toBeVisible()
    await expect(page.getByText(/Error 404/i)).toBeVisible()
  })
})
