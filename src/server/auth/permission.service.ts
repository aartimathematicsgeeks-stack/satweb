import type { Permission, RoleCode } from '@/shared/constants';
import type { PrismaService } from '../db/prisma';

/** Role → permission resolution backed by the roles/permissions tables, cached briefly. */
export class PermissionService {
  private cache: { at: number; map: Map<string, Permission[]> } | null = null;
  private static readonly TTL_MS = 60_000;

  constructor(private readonly prisma: PrismaService) {}

  async permissionsFor(roles: RoleCode[]): Promise<Set<Permission>> {
    const map = await this.load();
    const out = new Set<Permission>();
    for (const r of roles) for (const p of map.get(r) ?? []) out.add(p);
    return out;
  }

  invalidate() {
    this.cache = null;
  }

  private async load() {
    if (this.cache && Date.now() - this.cache.at < PermissionService.TTL_MS) return this.cache.map;
    const roles = await this.prisma.role.findMany({
      include: { permissions: { include: { permission: true } } },
    });
    const map = new Map<string, Permission[]>();
    for (const r of roles)
      map.set(
        r.code,
        r.permissions.map((rp) => rp.permission.code as Permission),
      );
    this.cache = { at: Date.now(), map };
    return map;
  }
}
