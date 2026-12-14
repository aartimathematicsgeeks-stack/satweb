import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { Permission, RoleCode } from '@/shared/constants';
import type { PrismaClient } from '../../src/server/db/generated/client';
import { COUNTRIES, CURRICULA, seedAcademics } from '../../prisma/seed/academics';
import { ALL_PLANS } from '../../prisma/seed/commerce';
import { syncReferenceData } from '../../prisma/seed/reference-sync';
import { createTestApp, type TestApp } from './harness';

describe('Production reference data sync', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());
  const db = () => t.prisma as unknown as PrismaClient;

  it('creates missing reference rows, is idempotent and never overwrites admin changes', async () => {
    const first = await syncReferenceData(db());
    expect(first).toMatchObject({ countries: COUNTRIES.length, curricula: CURRICULA.length });
    expect(first.plans).toBe(ALL_PLANS.length); // Free, Premium, Family
    expect(first.prices).toBeGreaterThan(30);
    expect(await t.prisma.planPrice.count()).toBe(first.prices);

    // Second run: nothing to do.
    const again = await syncReferenceData(db());
    expect(Object.values(again).every((n) => n === 0)).toBe(true);

    // Admin edits: change a price, remove another (inactive), rename a country, change a flag.
    const india = await t.prisma.country.findUniqueOrThrow({ where: { code: 'IN' } });
    const uae = await t.prisma.country.findUniqueOrThrow({ where: { code: 'AE' } });
    const edited = await t.prisma.planPrice.findFirstOrThrow({
      where: { countryId: india.id, interval: 'MONTH' },
    });
    await t.prisma.planPrice.update({ where: { id: edited.id }, data: { amountMinor: 12345 } });
    await t.prisma.planPrice.updateMany({
      where: { countryId: uae.id },
      data: { isActive: false },
    });
    await t.prisma.country.update({ where: { id: india.id }, data: { name: 'Bharat' } });
    await t.prisma.featureFlag.update({ where: { key: 'ai.tutor' }, data: { enabled: false } });

    const third = await syncReferenceData(db());
    expect(third.prices).toBe(0);
    expect(
      (await t.prisma.planPrice.findUniqueOrThrow({ where: { id: edited.id } })).amountMinor,
    ).toBe(12345);
    expect(await t.prisma.planPrice.count({ where: { countryId: uae.id, isActive: true } })).toBe(
      0,
    );
    expect((await t.prisma.country.findUniqueOrThrow({ where: { id: india.id } })).name).toBe(
      'Bharat',
    );
    expect(
      (await t.prisma.featureFlag.findUniqueOrThrow({ where: { key: 'ai.tutor' } })).enabled,
    ).toBe(false);
  });

  it('brings role permissions in line with the code', async () => {
    const parent = await t.prisma.role.findUniqueOrThrow({ where: { code: RoleCode.PARENT } });
    const admin = await t.prisma.role.findUniqueOrThrow({ where: { code: RoleCode.SUPER_ADMIN } });
    const billing = await t.prisma.permission.findUniqueOrThrow({
      where: { code: Permission.BILLING_MANAGE },
    });
    // A grant that shouldn't exist, and a missing one.
    await t.prisma.rolePermission.create({ data: { roleId: parent.id, permissionId: billing.id } });
    await t.prisma.rolePermission.delete({
      where: { roleId_permissionId: { roleId: admin.id, permissionId: billing.id } },
    });
    const r = await syncReferenceData(db());
    expect(r).toMatchObject({ grantsAdded: 1, grantsRevoked: 1 });
    expect(
      await t.prisma.rolePermission.count({
        where: { roleId: parent.id, permissionId: billing.id },
      }),
    ).toBe(0);
    expect(
      await t.prisma.rolePermission.count({
        where: { roleId: admin.id, permissionId: billing.id },
      }),
    ).toBe(1);
  });

  it('maps syllabi for curricula that have none, using existing chapters', async () => {
    await seedAcademics(db(), () => undefined);
    const jp = await t.prisma.curriculum.findFirstOrThrow({ where: { code: 'GB-DIGITAL-SAT' } });
    const before = await t.prisma.syllabusVersion.count({ where: { curriculumId: jp.id } });
    const chaptersBefore = await t.prisma.syllabusChapter.count({
      where: { syllabusVersion: { curriculumId: jp.id } },
    });
    expect(before).toBeGreaterThan(0);
    await t.prisma.syllabusVersion.deleteMany({ where: { curriculumId: jp.id } });

    const r = await syncReferenceData(db());
    expect(r.syllabusVersions).toBe(before);
    expect(r.syllabusChapters).toBe(chaptersBefore);
    expect(await syncReferenceData(db())).toMatchObject({
      syllabusVersions: 0,
      syllabusChapters: 0,
    });
  }, 180_000); // seeds the full academic structure
});
