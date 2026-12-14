import type { LessonSectionKind } from '@/shared/constants';
import type { LessonBlock } from '@/shared/validation';
import type { Prisma } from '@/server/db/prisma';

/** Shape of Lesson.publishedSnapshot written by Workstream A on publish. */
export interface LessonSnapshot {
  title: string;
  summary: string | null;
  objectives: string[];
  estimatedMinutes: number;
  sections: {
    id: string;
    kind: LessonSectionKind;
    title: string;
    order: number;
    blocks: LessonBlock[];
  }[];
}

/** Defensive read of the snapshot JSON (missing fields fall back to safe defaults). */
export function readSnapshot(value: Prisma.JsonValue | null | undefined): LessonSnapshot | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const v = value as Record<string, unknown>;
  const sections = Array.isArray(v.sections) ? (v.sections as LessonSnapshot['sections']) : [];
  return {
    title: typeof v.title === 'string' ? v.title : '',
    summary: typeof v.summary === 'string' ? v.summary : null,
    objectives: Array.isArray(v.objectives) ? (v.objectives as string[]) : [],
    estimatedMinutes: typeof v.estimatedMinutes === 'number' ? v.estimatedMinutes : 10,
    sections: sections
      .filter((s) => s && typeof s.id === 'string')
      .map((s) => ({ ...s, blocks: Array.isArray(s.blocks) ? s.blocks : [] }))
      .sort((a, b) => a.order - b.order),
  };
}

/** Question ids referenced by `question` blocks of the snapshot. */
export function snapshotQuestionIds(s: LessonSnapshot): string[] {
  const ids = new Set<string>();
  for (const sec of s.sections)
    for (const b of sec.blocks) if (b.type === 'question') ids.add(b.questionId);
  return [...ids];
}
