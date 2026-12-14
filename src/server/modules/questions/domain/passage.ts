import { createHash } from 'node:crypto';
import type { PassageDto } from '@/shared/types';
import type { Tx } from '@/server/db/prisma';

/**
 * Passage sets: one reading passage shared by several questions.
 *
 * Passages are immutable. Nothing updates a passage row in place: a corrected passage is a new row
 * (seeded passages keep their externalId and differ by contentHash) and new question versions point
 * at it, so past attempts keep showing the passage the child actually read.
 */

export interface PassageContent {
  title: string;
  body: string;
  source?: string | null;
}

const clean = (p: PassageContent) => ({
  title: p.title.trim(),
  body: p.body.trim(),
  source: p.source?.trim() ? p.source.trim() : null,
});

/** SHA-256 of the trimmed title, body and source (formatting changes count as a new passage). */
export function passageContentHash(p: PassageContent): string {
  const c = clean(p);
  return createHash('sha256')
    .update(JSON.stringify([c.title, c.body, c.source]))
    .digest('hex');
}

/** Creates a passage row (admin-made passages have no externalId). Returns its id. */
export async function createPassage(
  db: Tx,
  p: PassageContent,
  opts: { createdById: string | null; externalId?: string | null },
): Promise<string> {
  const c = clean(p);
  const row = await db.passage.create({
    data: {
      ...c,
      externalId: opts.externalId ?? null,
      contentHash: passageContentHash(c),
      createdById: opts.createdById,
    },
    select: { id: true },
  });
  return row.id;
}

/**
 * Seeded passages: the row with this externalId and exactly this content, created if missing.
 * A corrected seed passage therefore becomes a NEW row; the old one stays for past attempts.
 */
export async function ensureSeedPassage(
  db: Tx,
  p: PassageContent & { externalId: string },
): Promise<string> {
  const contentHash = passageContentHash(p);
  const existing = await db.passage.findUnique({
    where: { externalId_contentHash: { externalId: p.externalId, contentHash } },
    select: { id: true },
  });
  if (existing) return existing.id;
  return createPassage(db, p, { createdById: null, externalId: p.externalId });
}

export function toPassageDto(p: {
  id: string;
  title: string;
  body: string;
  source: string | null;
}): PassageDto {
  return { id: p.id, title: p.title, body: p.body, source: p.source };
}

/**
 * Keeps the questions of one passage together: every later question of a passage moves up to sit
 * right after the earlier ones, and each run is ordered by passage position. Questions without a
 * passage keep their place. Stable and pure (used by practice sessions, worksheets and exams).
 */
export function keepPassagesTogether<T>(
  items: readonly T[],
  passageOf: (t: T) => { passageId: string | null; passageOrder: number | null },
): T[] {
  const runs = new Map<string, T[]>();
  const slots: ({ item: T } | { run: string })[] = [];
  for (const item of items) {
    const { passageId } = passageOf(item);
    if (!passageId) {
      slots.push({ item });
      continue;
    }
    const run = runs.get(passageId);
    if (run) run.push(item);
    else {
      runs.set(passageId, [item]);
      slots.push({ run: passageId });
    }
  }
  const order = (t: T) => passageOf(t).passageOrder ?? Number.MAX_SAFE_INTEGER;
  return slots.flatMap((s) =>
    'run' in s ? [...(runs.get(s.run) as T[])].sort((a, b) => order(a) - order(b)) : [s.item],
  );
}
