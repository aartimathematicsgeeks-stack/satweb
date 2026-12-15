import { DEFAULT_ROLE_PERMISSIONS, PERMISSIONS } from '@/shared/constants';
import type { PrismaClient } from '../../src/server/db/generated/client';
import { FLAG_DEFAULTS } from '../../src/server/flags/feature-flags.service';

const ROLE_NAMES: Record<string, string> = {
  PARENT: 'Parent',
  CONTENT_MANAGER: 'Content Manager',
  CONTENT_REVIEWER: 'Content Reviewer',
  TEACHER: 'Teacher',
  SUPER_ADMIN: 'Super Admin',
};

export async function seedReference(prisma: PrismaClient, log: (s: string) => void) {
  for (const code of PERMISSIONS)
    await prisma.permission.upsert({ where: { code }, update: {}, create: { code } });
  const perms = await prisma.permission.findMany();
  for (const [code, granted] of Object.entries(DEFAULT_ROLE_PERMISSIONS)) {
    const role = await prisma.role.upsert({
      where: { code },
      update: { name: ROLE_NAMES[code] ?? code },
      create: { code, name: ROLE_NAMES[code] ?? code },
    });
    await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });
    await prisma.rolePermission.createMany({
      data: perms
        .filter((p) => (granted as string[]).includes(p.code))
        .map((p) => ({ roleId: role.id, permissionId: p.id })),
    });
  }
  for (const [key, enabled] of Object.entries(FLAG_DEFAULTS))
    await prisma.featureFlag.upsert({ where: { key }, update: {}, create: { key, enabled } });
  log('roles, permissions, feature flags');
}
