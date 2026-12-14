/**
 * Demo accounts. Parents and staff authenticate with Supabase Auth, so accounts are created through
 * the Supabase Admin API (service-role key) and mirrored into our users table with the same id.
 * Idempotent: existing Supabase users are found by email (password re-set to the demo value),
 * DB rows are upserted, and the demo child is only created once.
 *
 * DEMO CREDENTIALS, development only (the seed refuses to run in production):
 *   parent@demo.test   / DemoParent123    (parent with one student, "Maya", target 1450)
 *   admin@demo.test    / DemoAdmin123     (SUPER_ADMIN)
 *   editor@demo.test   / DemoEditor123    (CONTENT_MANAGER)
 *   reviewer@demo.test / DemoReviewer123  (CONTENT_REVIEWER)
 */
import {
  createClient,
  type SupabaseClient,
  type User as SupabaseUser,
} from '@supabase/supabase-js';
import { CURRENT_CONSENT_VERSION, RoleCode, type ConsentType } from '@/shared/constants';
import type { PrismaClient } from '../../src/server/db/generated/client';

interface DemoAccount {
  email: string;
  password: string;
  name: string;
  roles: RoleCode[];
  parent?: boolean;
}

const ACCOUNTS: DemoAccount[] = [
  {
    email: 'parent@demo.test',
    password: 'DemoParent123',
    name: 'Demo Parent',
    roles: [RoleCode.PARENT],
    parent: true,
  },
  {
    email: 'admin@demo.test',
    password: 'DemoAdmin123',
    name: 'Demo Admin',
    roles: [RoleCode.SUPER_ADMIN],
  },
  {
    email: 'editor@demo.test',
    password: 'DemoEditor123',
    name: 'Demo Editor',
    roles: [RoleCode.CONTENT_MANAGER],
  },
  {
    email: 'reviewer@demo.test',
    password: 'DemoReviewer123',
    name: 'Demo Reviewer',
    roles: [RoleCode.CONTENT_REVIEWER],
  },
];

const PARENT_CONSENTS: ConsentType[] = ['TERMS', 'PRIVACY', 'CHILD_DATA_PROCESSING', 'AI_FEATURES'];

async function findSupabaseUser(
  supabase: SupabaseClient,
  email: string,
): Promise<SupabaseUser | null> {
  for (let page = 1; page <= 50; page++) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw new Error(`Supabase listUsers failed: ${error.message}`);
    const match = data.users.find((u) => u.email?.toLowerCase() === email);
    if (match) return match;
    if (data.users.length < 200) return null;
  }
  return null;
}

async function ensureSupabaseUser(supabase: SupabaseClient, a: DemoAccount): Promise<string> {
  const existing = await findSupabaseUser(supabase, a.email);
  if (existing) {
    // We cannot read the current password, so (re)set it to the documented demo value.
    const { error } = await supabase.auth.admin.updateUserById(existing.id, {
      password: a.password,
      email_confirm: true,
    });
    if (error) throw new Error(`Supabase updateUser(${a.email}) failed: ${error.message}`);
    return existing.id;
  }
  const { data, error } = await supabase.auth.admin.createUser({
    email: a.email,
    password: a.password,
    email_confirm: true,
    user_metadata: { name: a.name },
  });
  if (error || !data.user)
    throw new Error(`Supabase createUser(${a.email}) failed: ${error?.message ?? 'no user'}`);
  return data.user.id;
}

export async function seedUsers(prisma: PrismaClient, log: (s: string) => void) {
  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    console.warn('  ! users: SUPABASE_SERVICE_ROLE_KEY not set: skipping demo accounts');
    return;
  }
  const supabase = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const india = await prisma.country.findUniqueOrThrow({ where: { code: 'IN' } });
  let ready = 0;
  for (const a of ACCOUNTS) {
    const id = await ensureSupabaseUser(supabase, a);
    const byEmail = await prisma.user.findUnique({ where: { email: a.email } });
    if (byEmail && byEmail.id !== id) {
      console.warn(
        `  ! users: ${a.email} exists in the database with a different id (${byEmail.id}); skipping`,
      );
      continue;
    }
    await prisma.user.upsert({
      where: { id },
      update: { name: a.name, status: 'ACTIVE', deletedAt: null },
      create: { id, email: a.email, name: a.name, countryId: a.parent ? india.id : null },
    });
    const roles = await prisma.role.findMany({ where: { code: { in: a.roles } } });
    for (const role of roles) {
      await prisma.userRole.upsert({
        where: { userId_roleId: { userId: id, roleId: role.id } },
        update: {},
        create: { userId: id, roleId: role.id },
      });
    }
    if (a.parent) await seedParent(prisma, id);
    ready++;
  }
  log(`users: ${ready} demo accounts ready (${ACCOUNTS.map((a) => a.email).join(', ')})`);
}

async function seedParent(prisma: PrismaClient, userId: string) {
  const profile = await prisma.parentProfile.upsert({
    where: { userId },
    update: {},
    create: { userId, preferredLanguage: 'en' },
  });

  for (const type of PARENT_CONSENTS) {
    const latest = await prisma.consentRecord.findFirst({
      where: { userId, type },
      orderBy: { createdAt: 'desc' },
    });
    if (latest?.granted && latest.version === CURRENT_CONSENT_VERSION) continue;
    await prisma.consentRecord.create({
      data: { userId, type, version: CURRENT_CONSENT_VERSION, granted: true, userAgent: 'seed' },
    });
  }

  const existingChild = await prisma.parentStudentRelationship.findFirst({
    where: { parentProfileId: profile.id, student: { displayName: 'Maya', deletedAt: null } },
  });
  if (existingChild) return;

  const [us, grade] = await Promise.all([
    prisma.country.findUniqueOrThrow({ where: { code: 'US' } }),
    prisma.grade.findUniqueOrThrow({ where: { level: 1 } }),
  ]);
  const curriculum = await prisma.curriculum.findUniqueOrThrow({
    where: { countryId_code: { countryId: us.id, code: 'US-DIGITAL-SAT' } },
  });
  // Next test date: about ten weeks from today.
  const testDate = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate() + 70));
  await prisma.studentProfile.create({
    data: {
      displayName: 'Maya',
      avatar: 'owl',
      gradeId: grade.id,
      countryId: us.id,
      curriculumId: curriculum.id,
      interests: ['stem', 'medicine'],
      dailyGoalMinutes: 30,
      aiTutorEnabled: true,
      timezone: 'America/New_York',
      targetScore: 1450,
      testDate,
      parents: { create: { parentProfileId: profile.id, relationship: 'PARENT', isPrimary: true } },
    },
  });
}
