import { expect, type Page, test } from '@playwright/test'

import { login } from '../helpers/login'
import { cleanupTestUser, seedTestUser, testUser } from '../helpers/seedUser'

const base = 'http://localhost:3000'

test.describe('Admin Panel', () => {
  let page: Page

  test.beforeAll(async ({ browser }) => {
    await seedTestUser()

    const context = await browser.newContext({ locale: 'de-DE' })
    page = await context.newPage()

    await login({ page, user: testUser })
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('shows the collections in the navigation', async () => {
    await page.goto(`${base}/admin`)
    const nav = page.locator('nav')
    await expect(nav.getByRole('link', { name: 'Seiten', exact: true })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Projekte', exact: true })).toBeVisible()
  })

  test('lists the pages with their paths', async () => {
    await page.goto(`${base}/admin/collections/pages`)
    await expect(page.locator('h1', { hasText: 'Seiten' }).first()).toBeVisible()
    // The list is sorted by path, 10 per page.
    await expect(page.getByText('/digitale-loesungen/ads-kampagnen')).toBeVisible()
  })

  test('opens the create view of a page', async () => {
    await page.goto(`${base}/admin/collections/pages/create`)
    await expect(page).toHaveURL(/\/admin\/collections\/pages\/[a-zA-Z0-9-_]+/)
    await expect(page.locator('input[name="title"]')).toBeVisible()
  })
})
