/**
 * Production-safe reference data sync, run on every production deploy (scripts/deploy-db.ts).
 *
 * INSERT-ONLY: creates reference rows that don't exist yet (by natural key) and never updates or
 * deletes anything an admin may have changed in production: countries, curricula, examination
 * providers and examinations, curriculum syllabus mappings, plans and prices, feature flags,
 * achievements (badges).
 * Role permissions are the one exception: they are defined in code, so they are brought in line
 * (missing grants added, removed grants revoked) inside a single transaction.
 *
 * Content (chapters, lessons, questions, mock tests) is NOT synced here; syllabus mappings are
 * only created for chapters that already exist in the database.
 *
 * Every table is read with one bulk query so this stays fast over a high-latency connection.
 */
import { DEFAULT_ROLE_PERMISSIONS, PERMISSIONS } from '@/shared/constants';
import { toMinor } from '@/shared/billing/promo';
import type { PrismaClient } from '../../src/server/db/generated/client';
import { FLAG_DEFAULTS } from '../../src/server/flags/feature-flags.service';
import {
  COUNTRIES,
  CURRICULA,
  CURRICULUM,
  EFFECTIVE_FROM,
  EXAMINATIONS,
  GRADES,
  PROVIDERS,
  SUBJECTS,
  SYLLABI,
  SYLLABUS_VERSION,
} from './academics';
import { ALL_PLANS, LOCAL_CURRENCY, type LocalCountry } from './commerce';
import { ACHIEVEMENTS } from './gamification';

const ROLE_NAMES: Record<string, string> = {
  PARENT: 'Parent',
  CONTENT_MANAGER: 'Content Manager',
  CONTENT_REVIEWER: 'Content Reviewer',
  TEACHER: 'Teacher',
  SUPER_ADMIN: 'Super Admin',
};

export interface SyncReport {
  permissions: number;
  roles: number;
  grantsAdded: number;
  grantsRevoked: number;
  teachersAdded: number;
  featureFlags: number;
  countries: number;
  curricula: number;
  grades: number;
  subjects: number;
  providers: number;
  examinations: number;
  examinationGrades: number;
  syllabusVersions: number;
  syllabusChapters: number;
  plans: number;
  prices: number;
  achievements: number;
}

export async function syncReferenceData(
  prisma: PrismaClient,
  log: (s: string) => void = () => undefined,
): Promise<SyncReport> {
  const r: SyncReport = {
    permissions: 0,
    roles: 0,
    grantsAdded: 0,
    grantsRevoked: 0,
    teachersAdded: 0,
    featureFlags: 0,
    countries: 0,
    curricula: 0,
    grades: 0,
    subjects: 0,
    providers: 0,
    examinations: 0,
    examinationGrades: 0,
    syllabusVersions: 0,
    syllabusChapters: 0,
    plans: 0,
    prices: 0,
    achievements: 0,
  };

  // ---------------------------------------------------------------- roles & permissions
  await prisma.$transaction(async (tx) => {
    r.permissions = (
      await tx.permission.createMany({
        data: PERMISSIONS.map((code) => ({ code })),
        skipDuplicates: true,
      })
    ).count;
    r.roles = (
      await tx.role.createMany({
        data: Object.keys(DEFAULT_ROLE_PERMISSIONS).map((code) => ({
          code,
          name: ROLE_NAMES[code] ?? code,
        })),
        skipDuplicates: true,
      })
    ).count;
    const perms = await tx.permission.findMany({ select: { id: true, code: true } });
    const roles = await tx.role.findMany({
      where: { code: { in: Object.keys(DEFAULT_ROLE_PERMISSIONS) } },
      select: { id: true, code: true, permissions: { select: { permissionId: true } } },
    });
    for (const role of roles) {
      const granted = new Set(
        (DEFAULT_ROLE_PERMISSIONS[role.code as keyof typeof DEFAULT_ROLE_PERMISSIONS] ??
          []) as string[],
      );
      const want = new Set(perms.filter((p) => granted.has(p.code)).map((p) => p.id));
      const have = new Set(role.permissions.map((p) => p.permissionId));
      const add = [...want].filter((id) => !have.has(id));
      const remove = [...have].filter((id) => !want.has(id));
      if (add.length)
        r.grantsAdded += (
          await tx.rolePermission.createMany({
            data: add.map((permissionId) => ({ roleId: role.id, permissionId })),
            skipDuplicates: true,
          })
        ).count;
      if (remove.length)
        r.grantsRevoked += (
          await tx.rolePermission.deleteMany({
            where: { roleId: role.id, permissionId: { in: remove } },
          })
        ).count;
    }
    // Every Super Admin also holds the Teacher role (it is how staff follow children's progress).
    const teacher = await tx.role.findUnique({ where: { code: 'TEACHER' }, select: { id: true } });
    if (teacher) {
      const admins = await tx.userRole.findMany({
        where: { role: { code: 'SUPER_ADMIN' } },
        select: { userId: true },
      });
      r.teachersAdded = (
        await tx.userRole.createMany({
          data: admins.map((a) => ({ userId: a.userId, roleId: teacher.id })),
          skipDuplicates: true,
        })
      ).count;
    }
  });
  r.featureFlags = (
    await prisma.featureFlag.createMany({
      data: Object.entries(FLAG_DEFAULTS).map(([key, enabled]) => ({ key, enabled })),
      skipDuplicates: true,
    })
  ).count;

  // ---------------------------------------------------------------- academics
  r.countries = (await prisma.country.createMany({ data: COUNTRIES, skipDuplicates: true })).count;
  const countryIds = new Map(
    (await prisma.country.findMany({ select: { id: true, code: true } })).map((c) => [
      c.code,
      c.id,
    ]),
  );
  r.curricula = (
    await prisma.curriculum.createMany({
      data: CURRICULA.filter((c) => countryIds.has(c.country)).map((c) => ({
        countryId: countryIds.get(c.country)!,
        code: c.code,
        name: c.name,
        description: c.description,
      })),
      skipDuplicates: true,
    })
  ).count;
  r.grades = (
    await prisma.grade.createMany({
      data: GRADES,
      skipDuplicates: true,
    })
  ).count;
  r.subjects = (await prisma.subject.createMany({ data: SUBJECTS, skipDuplicates: true })).count;
  r.providers = (
    await prisma.examinationProvider.createMany({
      data: PROVIDERS.map((p) => ({
        code: p.code,
        name: p.name,
        website: p.website,
        description: p.description,
        countryId: p.country ? (countryIds.get(p.country) ?? null) : null,
      })),
      skipDuplicates: true,
    })
  ).count;

  const [grades, subjects, providers] = await Promise.all([
    prisma.grade.findMany({ select: { id: true, level: true } }),
    prisma.subject.findMany({ select: { id: true, code: true } }),
    prisma.examinationProvider.findMany({ select: { id: true, code: true } }),
  ]);
  const gradeIds = new Map(grades.map((g) => [g.level, g.id]));
  const subjectIds = new Map(subjects.map((s) => [s.code, s.id]));
  const providerIds = new Map(providers.map((p) => [p.code, p.id]));
  r.examinations = (
    await prisma.examination.createMany({
      data: EXAMINATIONS.filter((e) => providerIds.has(e.provider)).map((e) => ({
        providerId: providerIds.get(e.provider)!,
        code: e.code,
        name: e.name,
        subjectId: subjectIds.get(e.subject) ?? null,
      })),
      skipDuplicates: true,
    })
  ).count;
  const exams = await prisma.examination.findMany({
    select: { id: true, code: true, provider: { select: { code: true } } },
  });
  const examIds = new Map(exams.map((e) => [`${e.provider.code}:${e.code}`, e.id]));
  const examIdByCode = new Map(
    EXAMINATIONS.map((e) => [e.code, examIds.get(`${e.provider}:${e.code}`)]),
  );
  r.examinationGrades = (
    await prisma.examinationGrade.createMany({
      data: EXAMINATIONS.flatMap((e) => {
        const examinationId = examIdByCode.get(e.code);
        return examinationId
          ? e.grades
              .filter((l) => gradeIds.has(l))
              .map((l) => ({ examinationId, gradeId: gradeIds.get(l)! }))
          : [];
      }),
      skipDuplicates: true,
    })
  ).count;

  // ---------------------------------------------------------------- syllabus mappings
  // Chapters by `${grade}:${subject}` in curriculum order, matched to existing rows by slug.
  const chapterRows = await prisma.chapter.findMany({
    select: { id: true, gradeId: true, subjectId: true, slug: true },
  });
  const chapterId = new Map(
    chapterRows.map((c) => [`${c.gradeId}:${c.subjectId}:${c.slug}`, c.id]),
  );
  const chapterIndex = new Map<string, { id: string; slug: string }[]>();
  for (const gs of CURRICULUM) {
    const gradeId = gradeIds.get(gs.grade);
    const subjectId = subjectIds.get(gs.subject);
    if (!gradeId || !subjectId) continue;
    const list = gs.chapters
      .map((ch) => ({ id: chapterId.get(`${gradeId}:${subjectId}:${ch.slug}`), slug: ch.slug }))
      .filter((c): c is { id: string; slug: string } => !!c.id);
    chapterIndex.set(`${gs.grade}:${gs.subject}`, list);
  }
  const curricula = await prisma.curriculum.findMany({ select: { id: true, code: true } });
  const curriculumIds = new Map(curricula.map((c) => [c.code, c.id]));
  const existingVersions = new Set(
    (
      await prisma.syllabusVersion.findMany({
        where: { version: SYLLABUS_VERSION },
        select: { curriculumId: true, examinationId: true, gradeId: true, subjectId: true },
      })
    ).map((v) => `${v.curriculumId}:${v.examinationId ?? '-'}:${v.gradeId}:${v.subjectId}`),
  );
  const examGrades = new Map(EXAMINATIONS.map((e) => [e.code, e.grades]));
  for (const s of SYLLABI) {
    const curriculumId = curriculumIds.get(s.curriculum);
    const subjectId = subjectIds.get(s.subject);
    const examinationId = s.exam ? examIdByCode.get(s.exam) : null;
    if (!curriculumId || !subjectId || examinationId === undefined) continue;
    for (const { level } of GRADES) {
      const gradeId = gradeIds.get(level);
      const chapters = chapterIndex.get(`${level}:${s.subject}`) ?? [];
      if (!gradeId || !chapters.length) continue;
      if (s.exam && !(examGrades.get(s.exam) ?? []).includes(level)) continue;
      const key = `${curriculumId}:${examinationId ?? '-'}:${gradeId}:${subjectId}`;
      if (existingVersions.has(key)) continue;
      await prisma.$transaction(async (tx) => {
        const sv = await tx.syllabusVersion.create({
          data: {
            curriculumId,
            examinationId,
            gradeId,
            subjectId,
            version: SYLLABUS_VERSION,
            effectiveFrom: EFFECTIVE_FROM,
          },
        });
        r.syllabusChapters += (
          await tx.syllabusChapter.createMany({
            data: chapters.map((c, order) => ({
              syllabusVersionId: sv.id,
              chapterId: c.id,
              order,
            })),
            skipDuplicates: true,
          })
        ).count;
      });
      existingVersions.add(key);
      r.syllabusVersions++;
    }
  }

  // ---------------------------------------------------------------- plans & prices
  r.plans = (
    await prisma.subscriptionPlan.createMany({
      data: ALL_PLANS.map((p) => ({
        code: p.code,
        name: p.name,
        description: p.description,
        featureKeys: p.featureKeys,
        maxStudents: p.maxStudents,
        isFree: p.isFree,
        highlighted: p.highlighted,
        order: p.order,
        audience: 'PARENT' as const,
      })),
      skipDuplicates: true,
    })
  ).count;
  const plans = await prisma.subscriptionPlan.findMany({ select: { id: true, code: true } });
  const planIds = new Map(plans.map((p) => [p.code, p.id]));
  // A price "slot" (plan × country/default × interval) that has ever had a row — active or not —
  // belongs to the admins: an edited or removed price is never recreated.
  const slots = new Set(
    (
      await prisma.planPrice.findMany({ select: { planId: true, countryId: true, interval: true } })
    ).map((p) => `${p.planId}:${p.countryId ?? '-'}:${p.interval}`),
  );
  const newPrices: {
    planId: string;
    countryId: string | null;
    currency: string;
    interval: 'MONTH' | 'YEAR';
    amountMinor: number;
  }[] = [];
  for (const p of ALL_PLANS) {
    const planId = planIds.get(p.code);
    if (!planId) continue;
    for (const interval of ['MONTH', 'YEAR'] as const) {
      const targets: [string | null, string, number | undefined][] = [
        [null, 'USD', p.prices.USD?.[interval]],
        ...(Object.entries(LOCAL_CURRENCY) as [LocalCountry, string][]).map(
          ([code, currency]): [string | null, string, number | undefined] => [
            countryIds.get(code) ?? '',
            currency,
            p.prices[code]?.[interval],
          ],
        ),
      ];
      for (const [countryId, currency, major] of targets) {
        if (major === undefined || countryId === '') continue;
        if (slots.has(`${planId}:${countryId ?? '-'}:${interval}`)) continue;
        newPrices.push({
          planId,
          countryId,
          currency,
          interval,
          amountMinor: toMinor(major, currency),
        });
      }
    }
  }
  if (newPrices.length)
    r.prices = (await prisma.planPrice.createMany({ data: newPrices, skipDuplicates: true })).count;

  const added = Object.entries(r)
    .filter(([, n]) => n > 0)
    .map(([k, n]) => `${k} +${n}`);
  log(added.length ? `reference data: ${added.join(', ')}` : 'reference data: up to date');
  // ---------------------------------------------------------------- achievements (badges)
  // New badges only (by code); existing ones, and any admin changes to them, are left alone.
  const known = new Set(
    (await prisma.achievement.findMany({ select: { code: true } })).map((a) => a.code),
  );
  const fresh = ACHIEVEMENTS.map((a, order) => ({ ...a, order, isActive: true })).filter(
    (a) => !known.has(a.code),
  );
  if (fresh.length)
    r.achievements = (
      await prisma.achievement.createMany({ data: fresh, skipDuplicates: true })
    ).count;
  log(`achievements: ${r.achievements} new`);

  return r;
}
