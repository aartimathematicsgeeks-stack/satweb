/** Pure lesson-player helpers (no React). */
import type { LessonSectionDto } from '@/shared/types';
import type { LessonSectionKind } from '@/shared/constants';

/** Index of the first section not yet completed; 0 if everything is done (revisit from the start). */
export function firstIncompleteIndex(sections: LessonSectionDto[], completed: string[]): number {
  const i = sections.findIndex((s) => !completed.includes(s.id));
  return i === -1 ? 0 : i;
}

export function sortedSections(sections: LessonSectionDto[]): LessonSectionDto[] {
  return [...sections].sort((a, b) => a.order - b.order);
}

export const SECTION_KIND_LABEL: Record<LessonSectionKind, string> = {
  INTRODUCTION: 'Introduction',
  OBJECTIVES: 'What you’ll learn',
  CONCEPT: 'Big idea',
  WORKED_EXAMPLE: 'Worked example',
  ILLUSTRATION: 'Picture it',
  INTERACTIVE: 'Try it',
  KNOWLEDGE_CHECK: 'Quick check',
  SUMMARY: 'Summary',
};

/** Seconds for the API (0 – 4 h). */
export function clampSectionSeconds(ms: number): number {
  return Math.max(0, Math.min(4 * 3600, Math.round(ms / 1000)));
}
