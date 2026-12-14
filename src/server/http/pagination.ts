import type { Paginated } from '@/shared/types';
import type { PaginationQuery } from '@/shared/validation';

export function pageArgs(q: Pick<PaginationQuery, 'page' | 'pageSize'>) {
  return { skip: (q.page - 1) * q.pageSize, take: q.pageSize };
}

/**
 * Converts `field:dir` into a Prisma orderBy, restricted to an allow-list to prevent
 * sorting on arbitrary/sensitive columns.
 */
export function orderBy<F extends string>(
  sort: string | undefined,
  allowed: readonly F[],
  fallback: Partial<Record<F, 'asc' | 'desc'>>,
): Partial<Record<F, 'asc' | 'desc'>> {
  if (!sort) return fallback;
  const [field, dir] = sort.split(':') as [F, 'asc' | 'desc'];
  if (!allowed.includes(field)) return fallback;
  return { [field]: dir } as Partial<Record<F, 'asc' | 'desc'>>;
}

export function paginated<T>(
  items: T[],
  total: number,
  q: Pick<PaginationQuery, 'page' | 'pageSize'>,
): Paginated<T> {
  return { items, total, page: q.page, pageSize: q.pageSize };
}
