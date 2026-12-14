import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Tests run with payments switched on (their billing assertions expect it); tests of the "off"
// mode stub NEXT_PUBLIC_PAYMENTS_ENABLED themselves.
const env = { NEXT_PUBLIC_PAYMENTS_ENABLED: 'true' };

const alias = {
  '@': fileURLToPath(new URL('./src', import.meta.url)),
  // `server-only` throws when imported outside React Server Components; tests import server code directly.
  'server-only': fileURLToPath(new URL('./tests/support/server-only.ts', import.meta.url)),
};

export default defineConfig({
  resolve: { alias },
  test: {
    projects: [
      {
        // React components, hooks and client-side helpers (co-located *.test.ts[x] files).
        plugins: [react()],
        resolve: { alias },
        test: {
          name: 'web',
          env,
          environment: 'jsdom',
          setupFiles: ['./src/test/setup.ts'],
          include: ['src/**/*.test.{ts,tsx}'],
          css: false,
        },
      },
      {
        // Pure server/domain logic — no database.
        resolve: { alias },
        test: {
          name: 'unit',
          env,
          environment: 'node',
          include: ['tests/unit/**/*.test.ts'],
        },
      },
      {
        // API integration tests: real Postgres (TEST_DATABASE_URL, name must contain "_test"),
        // requests dispatched in-process through the router. Files run one at a time.
        resolve: { alias },
        test: {
          name: 'integration',
          env,
          environment: 'node',
          include: ['tests/integration/**/*.test.ts'],
          setupFiles: ['./tests/integration/setup-env.ts'],
          globalSetup: ['./tests/integration/global-setup.ts'],
          fileParallelism: false,
          testTimeout: 30_000,
          hookTimeout: 60_000,
        },
      },
    ],
  },
});
