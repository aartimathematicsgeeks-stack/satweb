/**
 * Loads the SAT curriculum and content into a database, production included:
 *   1. academics: countries, curricula, the Digital SAT program, subjects, domains and skills
 *      (upserted by natural key, so domain and skill titles follow the code);
 *   2. content: skill lessons and questions, keyed by externalId. New questions are inserted; a
 *      corrected seed question gets a new published version (past attempts keep the old one);
 *      questions edited in the admin and existing lessons are never changed;
 *   3. mock tests: the published exam templates (rewritten only when their structure differs;
 *      past attempts keep their frozen papers).
 * No demo accounts are created. Safe to re-run.
 *
 * Usage: DIRECT_DATABASE_URL=postgresql://… npm run content:sync -- --yes
 */
import { config } from 'dotenv';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/server/db/generated/client';
import { seedAcademics } from '../prisma/seed/academics';
import { seedContent } from '../prisma/seed/content';
import { seedExams } from '../prisma/seed/exams';

config({ path: ['.env.local', '.env'], quiet: true });

async function main() {
  const url = process.env.DIRECT_DATABASE_URL ?? process.env.DATABASE_URL;
  if (!url) throw new Error('Set DIRECT_DATABASE_URL (or DATABASE_URL)');
  const host = new URL(url).host;
  if (!process.argv.includes('--yes')) {
    console.log(
      `[content-sync] would load SAT content into ${host}. Re-run with --yes to proceed.`,
    );
    return;
  }
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
  const log = (s: string) => console.log(`[content-sync] ${s}`);
  try {
    log(`target: ${host}`);
    await seedAcademics(prisma, log);
    await seedContent(prisma, log);
    await seedExams(prisma, log);
    log('done');
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error('[content-sync] FAILED:', e instanceof Error ? e.message : e);
  process.exit(1);
});
