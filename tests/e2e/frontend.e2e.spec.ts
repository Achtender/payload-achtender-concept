import { expect, test } from '@playwright/test'

// These tests expect the migrated content (`pnpm migrate:wordpress`).
const base = 'http://localhost:3000'

test.describe('Frontend', () => {
  test('home page', async ({ page }) => {
    await page.goto(`${base}/`)
    await expect(page).toHaveTitle('Achtender – Werbeagentur in Schwäbisch Gmünd')
    await expect(page.locator('h1').first()).toContainText('Verlässlich')
    await expect(page.getByRole('navigation', { name: 'Hauptnavigation' })).toBeVisible()
  })

  test('nested page with breadcrumbs', async ({ page }) => {
    await page.goto(`${base}/digitale-loesungen/wordpress-service/`)
    await expect(page.locator('h1')).toContainText('Service für WordPress-Webseiten')
    await expect(
      page.getByRole('navigation', { name: 'Brotkrumennavigation' }).getByRole('link', {
        name: 'Digitale Lösungen',
      }),
    ).toBeVisible()
  })

  test('project, post and category archive', async ({ page }) => {
    await page.goto(`${base}/referenzen/dh-gartenbau/`)
    await expect(page).toHaveTitle(/DH Gartenbau/)

    await page.goto(`${base}/aktuelles/blog/`)
    await expect(page.locator('h1')).toHaveText('Designwissen')
    await page
      .getByRole('link', { name: /^Lesen/ })
      .first()
      .click()
    await expect(page).toHaveURL(/\/aktuelles\/blog\/.+\/$/)
  })

  test('menu opens and closes', async ({ page }) => {
    // Wait for hydration, the menu button is a client component.
    await page.goto(`${base}/`, { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Menü öffnen' }).click()
    await expect(page.getByRole('dialog').getByRole('link', { name: 'Kontakt' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()
  })

  test('contact form validates required fields', async ({ page }) => {
    await page.goto(`${base}/kontakt/`)
    await page.getByRole('button', { name: 'Senden' }).click()
    await expect(page.getByText('Bitte füllen Sie dieses Feld aus.').first()).toBeVisible()
  })

  test('unknown pages return 404 and old URLs redirect', async ({ page }) => {
    const missing = await page.goto(`${base}/diese-seite-gibt-es-nicht/`)
    expect(missing?.status()).toBe(404)

    await page.goto(`${base}/projekte/dh-gartenbau/`)
    await expect(page).toHaveURL(`${base}/referenzen/dh-gartenbau/`)
  })
})
