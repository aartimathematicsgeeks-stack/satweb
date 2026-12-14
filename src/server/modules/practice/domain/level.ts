import { PRACTICE_LEVEL_NUDGE, PRACTICE_LEVELS, type PracticeLevel } from '@/shared/constants';
import type { PracticeLevelSuggestion } from '@/shared/types';

/**
 * Suggests a level change to the parent from the child's recent everyday-practice answers
 * (most recent first, only those since the level was last set). Never changes anything itself.
 */
export function suggestLevel(
  level: PracticeLevel,
  recentCorrect: readonly boolean[],
): PracticeLevelSuggestion | null {
  const answers = recentCorrect.slice(0, PRACTICE_LEVEL_NUDGE.window);
  if (answers.length < PRACTICE_LEVEL_NUDGE.minAnswers) return null;
  const accuracy = answers.filter(Boolean).length / answers.length;
  const i = PRACTICE_LEVELS.indexOf(level);
  const to =
    accuracy >= PRACTICE_LEVEL_NUDGE.up
      ? PRACTICE_LEVELS[i + 1]
      : accuracy < PRACTICE_LEVEL_NUDGE.down
        ? PRACTICE_LEVELS[i - 1]
        : undefined;
  if (!to) return null;
  return {
    direction: PRACTICE_LEVELS.indexOf(to) > i ? 'UP' : 'DOWN',
    to,
    accuracyPercent: Math.round(accuracy * 100),
    answers: answers.length,
  };
}
