/**
 * Country wording for school years on the server ("Grade" in the US, "Year" in the UK), for
 * places that only know an ISO country code (the free assessment, from the CDN geo header).
 * Country rows are read once and kept for 10 minutes.
 */
import { DEFAULT_GRADE_LABEL, INTERNATIONAL_GRADE_LABEL, gradeName } from '@/shared/copy/grade';
import type { PrismaService } from '@/server/db/prisma';

const TTL_MS = 10 * 60 * 1000;
let cache: { at: number; labels: Map<string, string> } | null = null;

const DEFAULT_COUNTRY = (process.env.NEXT_PUBLIC_DEFAULT_COUNTRY || 'US').toUpperCase();

async function labels(prisma: PrismaService): Promise<Map<string, string>> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.labels;
  const rows = await prisma.country.findMany({ select: { code: true, gradeLabel: true } });
  cache = {
    at: Date.now(),
    labels: new Map(rows.map((r) => [r.code.toUpperCase(), r.gradeLabel])),
  };
  return cache.labels;
}

/**
 * The label for a country code: its own when we list the country, the international "Grade"
 * for a country we don't list, and the launch market's when the country is unknown.
 */
export async function gradeLabelFor(
  prisma: PrismaService,
  countryCode: string | null | undefined,
): Promise<string> {
  const map = await labels(prisma);
  if (!countryCode) return map.get(DEFAULT_COUNTRY) ?? DEFAULT_GRADE_LABEL;
  return map.get(countryCode.toUpperCase()) ?? INTERNATIONAL_GRADE_LABEL;
}

/** "Digital SAT" for a program level, else "Grade 5" / "Year 5" for a country code (see gradeLabelFor). */
export async function gradeNameFor(
  prisma: PrismaService,
  level: number,
  countryCode: string | null | undefined,
): Promise<string> {
  return gradeName(level, await gradeLabelFor(prisma, countryCode));
}
