/**
 * Development/demo seed. Idempotent: safe to run repeatedly (`npm run db:seed`).
 * All educational content is ORIGINAL and illustrative — no copyrighted exam material.
 */
import { config } from 'dotenv';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../src/server/db/generated/client';
import { seedReference } from './reference';
import { seedAcademics } from './academics';
import { seedContent } from './content';
import { seedUsers } from './users';
import { seedGamification } from './gamification';
import { seedCommerce } from './commerce';
import { seedExams } from './exams';
import { reportContent } from './report';

// Local tooling reads .env.local (written by `npm run env:local`) then .env; process env wins.
config({ path: ['.env.local', '.env'], quiet: true });

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  if (process.env.APP_ENV === 'production')
    throw new Error('Refusing to seed demo data in production');
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
  try {
    const log = (s: string) => console.log(`  ✓ ${s}`);
    console.log('Seeding…');
    await seedReference(prisma, log); //      roles, permissions, feature flags, settings
    await seedAcademics(prisma, log); //      countries, curricula, providers, exams, grades, subjects, syllabi, chapters, topics, concepts   (Workstream A)
    await seedContent(prisma, log); //        lessons + questions (published)                                                              (Workstream A)
    await seedGamification(prisma, log); //   achievements                                                                                 (Workstream B)
    await seedCommerce(prisma, log); //       plans + prices                                                                               (Workstream B)
    await seedExams(prisma, log); //          mock exam templates (published)                                                              (Workstream B)
    await seedUsers(prisma, log); //          demo Supabase accounts + profiles + a child                                                  (Workstream A)
    await reportContent(prisma, log); //    counts per class / subject / type
    console.log('Done.');
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
