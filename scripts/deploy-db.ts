/**
 * Database step of a production deploy: apply pending migrations, check that every public table
 * has Row Level Security (scripts/check-rls.mjs), then sync reference data
 * (prisma/seed/reference-sync.ts — insert-only, never overwrites admin changes).
 *
 * Runs from `npm run vercel-build` (Vercel uses that script instead of `build`) and does nothing
 * unless VERCEL_ENV=production, so preview builds never touch the production database.
 * Run it by hand with `npm run db:deploy` (uses DIRECT_DATABASE_URL from the environment).
 *
 * Any failure exits non-zero, which fails the build: the previous deployment stays live and the
 * new code never runs against an un-migrated database.
 */
import { execFileSync } from 'node:child_process';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/server/db/generated/client';
import { syncReferenceData } from '../prisma/seed/reference-sync';

async function main() {
  const force = process.argv.includes('--force');
  const env = process.env.VERCEL_ENV;
  if (env !== 'production' && !force) {
    console.log(`[deploy-db] skipped: not a production deploy (VERCEL_ENV=${env ?? 'unset'})`);
    return;
  }
  const url = process.env.DIRECT_DATABASE_URL;
  if (!url)
    throw new Error(
      'DIRECT_DATABASE_URL is not set. Add the direct (session, port 5432) database URL to the ' +
        'Vercel production environment so migrations can run.',
    );

  console.log('[deploy-db] applying migrations…');
  execFileSync('npx', ['prisma', 'migrate', 'deploy'], { stdio: 'inherit', env: process.env });

  console.log('[deploy-db] checking Row Level Security…');
  execFileSync('node', ['scripts/check-rls.mjs'], {
    stdio: 'inherit',
    env: { ...process.env, DATABASE_URL: url },
  });

  console.log('[deploy-db] syncing reference data…');
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
  try {
    await syncReferenceData(prisma, (s) => console.log(`[deploy-db] ${s}`));
  } finally {
    await prisma.$disconnect();
  }
  console.log('[deploy-db] done');
}

main().catch((e) => {
  console.error('[deploy-db] FAILED:', e instanceof Error ? e.message : e);
  process.exit(1);
});
