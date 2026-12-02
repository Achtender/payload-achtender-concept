import fs from 'fs'

import { defineConfig, devices } from '@playwright/test'

import { loadEnv } from 'payload/node'

// Tests must never write to the shared database. Load the test overrides first;
// `loadEnv` only fills in variables that are still unset, so `.env.test.local`
// wins over `.env.development.local` and `.env.local`.
const testEnvFile = '.env.test.local'
if (!fs.existsSync(testEnvFile)) {
  throw new Error(`${testEnvFile} is missing. E2E tests must not run against the shared database.`)
}
process.loadEnvFile(testEnvFile)

// Load the remaining env files like Next.js does (.env.development.local, .env.local, …).
loadEnv()

const testDatabaseEnv: Record<string, string> = {}
for (const key of ['DATABASE_URL', 'DATABASE_URL_UNPOOLED', 'NEXT_PUBLIC_SERVER_URL']) {
  const value = process.env[key]
  if (value) testDatabaseEnv[key] = value
}
if ('DATABASE_URL' in testDatabaseEnv) testDatabaseEnv.BLOB_READ_WRITE_TOKEN = ''

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests/e2e',
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: 'chromium' },
    },
  ],
  webServer: {
    command: 'pnpm dev',
    // Never reuse a running dev server: it may be connected to the shared
    // database instead of the isolated test database below.
    reuseExistingServer: false,
    url: 'http://localhost:3000',
    env: testDatabaseEnv,
  },
})
