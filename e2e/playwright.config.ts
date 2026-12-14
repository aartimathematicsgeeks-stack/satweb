import { defineConfig, devices } from '@playwright/test';

/**
 * Full-stack E2E: requires local Supabase running, a migrated and seeded DB (`npm run setup`).
 * Builds and starts the single Next.js app (web + API under /api/v1) automatically.
 */
// A production build on its own port and dist dir: no dev overlays, no clash with `next dev` on :8095.
const WEB_URL = process.env.E2E_WEB_URL ?? 'http://localhost:8084';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 180_000,
  expect: { timeout: 15_000 },
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: WEB_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1360, height: 900 } },
    },
    { name: 'mobile', use: { ...devices['Pixel 7'] }, grep: /@mobile/ },
  ],
  webServer: {
    command:
      'NEXT_DIST_DIR=.next-e2e npm run build && NEXT_DIST_DIR=.next-e2e npx next start --port 8084',
    url: `${WEB_URL}/api/v1/health`,
    reuseExistingServer: true,
    timeout: 300_000,
    cwd: '..',
  },
});
