import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('homepage renders portfolio shell and hero', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveTitle(/Rz Codes/)
    // The h1 carries name, role and the value proposition.
    const h1 = page.locator('h1').first()
    await expect(h1).toContainText('Rabra Hierpa')
    await expect(h1).toContainText('Senior Software Engineer')
    await expect(page.getByRole('navigation')).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()

    // Primary CTA lands on the contact section the footer renders.
    const cta = page.getByRole('main').getByRole('link', { name: 'Get in touch' })
    await expect(cta).toHaveAttribute('href', '#contact')
    await expect(page.locator('#contact')).toBeAttached()
    await expect(page.getByRole('heading', { name: 'Selected work' })).toBeVisible()

    // Map-heavy apps are showcased for HR managers and startup founders.
    const workSection = page.locator('#work')
    await expect(workSection.getByRole('heading', { name: /SoundSite/i })).toBeVisible()
    await expect(workSection.getByRole('heading', { name: /Dandii/i })).toBeVisible()
    await expect(workSection.getByRole('heading', { name: /SoundSurfer/i })).toBeVisible()

    // Latest writing and top starred GitHub repos sit after Selected work.
    await expect(page.getByRole('heading', { name: 'Latest writing' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Top starred on GitHub' })).toBeVisible()

    // Recent experience shows only the last three roles on the landing page.
    await expect(page.getByRole('heading', { name: 'Recent experience' })).toBeVisible()
    await expect(page.locator('#experience ol > li')).toHaveCount(3)
  })

  // House style for the landing copy (src/content/landing.ts): "-" for ranges,
  // never en or em dashes. Covers the page body and the footer contact hub.
  test('homepage copy has no en or em dashes', async ({ page }) => {
    await page.goto('/')

    for (const region of [page.getByRole('main'), page.getByRole('contentinfo')]) {
      expect(await region.innerText()).not.toMatch(/[–—]/)
    }
  })
})
