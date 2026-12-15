import { DIFFICULTIES, KNOWLEDGE_CHECK_QUESTIONS, type Difficulty } from '@/shared/constants';
import type { LessonSnapshot } from './lesson-snapshot';

export interface CheckCandidate {
  id: string;
  difficulty: Difficulty;
}

/** Seeded lessons say this above their one question; replaced with a count when more are added. */
export const ONE_QUESTION_INTRO = 'Try one test-style question before you practice.';

const rank = (d: Difficulty) => DIFFICULTIES.indexOf(d);

/**
 * Extra questions for a lesson's "Check your understanding" part, so it holds `total` questions
 * with the authored ones. Picks evenly across the skill's questions ordered easy → hard, so the set
 * ramps up. Deterministic: the same lesson always shows (and accepts) the same questions.
 */
export function knowledgeCheckExtras(
  authored: readonly string[],
  pool: readonly CheckCandidate[],
  total: number = KNOWLEDGE_CHECK_QUESTIONS,
): string[] {
  const taken = new Set(authored);
  const rest = pool
    .filter((q) => !taken.has(q.id))
    .sort((a, b) => rank(a.difficulty) - rank(b.difficulty) || a.id.localeCompare(b.id));
  const need = Math.max(0, total - authored.length);
  if (rest.length <= need) return rest.map((q) => q.id);
  return Array.from({ length: need }, (_, i) => rest[Math.floor((i * rest.length) / need)]!.id);
}

/** Question ids already in the snapshot's knowledge-check sections. */
export function knowledgeCheckQuestionIds(s: LessonSnapshot): string[] {
  const ids: string[] = [];
  for (const sec of s.sections)
    if (sec.kind === 'KNOWLEDGE_CHECK')
      for (const b of sec.blocks)
        if (b.type === 'question' && !ids.includes(b.questionId)) ids.push(b.questionId);
  return ids;
}
