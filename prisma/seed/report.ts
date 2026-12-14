/** Seed summary: published, servable questions per program / subject / type (and difficulty for single-choice). */
import type { PrismaClient } from '../../src/server/db/generated/client';

export async function reportContent(prisma: PrismaClient, log: (s: string) => void) {
  const rows = await prisma.question.findMany({
    where: { publishedVersionId: { not: null }, archivedAt: null },
    select: {
      publishedVersion: { select: { type: true, difficulty: true } },
      topic: {
        select: {
          chapter: {
            select: { grade: { select: { level: true } }, subject: { select: { code: true } } },
          },
        },
      },
    },
  });
  const byKey = new Map<string, Map<string, number>>();
  for (const r of rows) {
    if (!r.publishedVersion) continue;
    const key = `Level ${r.topic.chapter.grade.level} ${r.topic.chapter.subject.code}`;
    const m = byKey.get(key) ?? new Map<string, number>();
    const t = r.publishedVersion.type;
    m.set(t, (m.get(t) ?? 0) + 1);
    if (t === 'SINGLE_CHOICE')
      m.set(
        `SC ${r.publishedVersion.difficulty}`,
        (m.get(`SC ${r.publishedVersion.difficulty}`) ?? 0) + 1,
      );
    byKey.set(key, m);
  }
  log(`published questions: ${rows.length}`);
  for (const key of [...byKey.keys()].sort())
    log(
      `  ${key}: ${[...byKey.get(key)!]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => `${k} ${v}`)
        .join(', ')}`,
    );
}
