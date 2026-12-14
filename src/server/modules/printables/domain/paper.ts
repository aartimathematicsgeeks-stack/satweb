/**
 * Pure helpers for offline printables (exam papers and worksheets).
 * Printables are generated on demand and never persisted: the seed is the only state, so the
 * same (source, seed) always regenerates the same paper while the question pool is unchanged.
 */
import { randomBytes } from 'node:crypto';

/** A short, URL-safe random seed (8 hex chars) for a new printable. */
export function newPrintableSeed(): string {
  return randomBytes(4).toString('hex');
}

/** RNG seed for an exam paper: scoped to the template so seeds never collide across papers. */
export function examPaperSeedKey(templateId: string, seed: string): string {
  return `paper:${templateId}:${seed}`;
}

/** RNG seed for a worksheet: every option that changes the selection is part of the key. */
export function worksheetSeedKey(opts: {
  scope: 'chapter' | 'topic';
  id: string;
  count: number;
  difficulty?: string | null;
  seed: string;
}): string {
  return `worksheet:${opts.scope}:${opts.id}:${opts.count}:${opts.difficulty ?? 'MIX'}:${opts.seed}`;
}

export interface SectionInput<T> {
  title: string;
  instructions: string | null;
  items: T[];
}

/** Numbers questions continuously across sections (1-based) and drops empty sections. */
export function numberSections<T>(
  sections: SectionInput<T>[],
): { title: string; instructions: string | null; items: { number: number; item: T }[] }[] {
  let n = 0;
  return sections
    .filter((s) => s.items.length > 0)
    .map((s) => ({
      title: s.title,
      instructions: s.instructions,
      items: s.items.map((item) => ({ number: ++n, item })),
    }));
}

/** Suggested worksheet time: the sum of expected times, rounded up to 5 minutes (min 5). */
export function suggestedMinutes(expectedTimeSec: number[]): number {
  const total = expectedTimeSec.reduce((a, b) => a + Math.max(0, b), 0);
  return Math.max(5, Math.ceil(total / 300) * 5);
}

/** Rounds marks to 2 decimals (template marks are decimals). */
export function roundMarks(n: number): number {
  return Math.round(n * 100) / 100;
}
