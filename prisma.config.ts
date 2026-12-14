import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

// Same precedence as Next.js for local tooling: .env.local first, then .env (process env wins).
config({ path: ['.env.local', '.env'], quiet: true });

/**
 * Migrations need a real direct (non-pooled) connection: set DIRECT_DATABASE_URL
 * (on Supabase, the session/direct URL). `prisma generate` never connects, so on a fresh
 * checkout or in CI without a database it falls back to a placeholder URL.
 */
const url =
  process.env.DIRECT_DATABASE_URL ??
  process.env.DATABASE_URL ??
  'postgresql://placeholder:placeholder@localhost:5432/placeholder';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx --conditions=react-server prisma/seed/index.ts',
  },
  datasource: { url },
});
