import type {
  PracticeAnswerFeedback,
  PracticeSessionDetail,
  StudentQuestionDto,
} from '@/shared/types';

export const Q1 = '00000000-0000-4000-8000-000000000001';
export const Q2 = '00000000-0000-4000-8000-000000000002';
export const SESSION = '00000000-0000-4000-8000-0000000000aa';

export function question(id: string, stem: string): StudentQuestionDto {
  return {
    questionId: id,
    versionId: `${id}-v`,
    type: 'SINGLE_CHOICE',
    format: 'TEXT',
    difficulty: 'EASY',
    stem,
    options: [
      { key: 'A', label: 'Two', imageUrl: null, side: null },
      { key: 'B', label: 'Nine', imageUrl: null, side: null },
    ],
    assets: [],
    marks: 1,
    expectedTimeSec: 30,
    hasHint: false,
    blankCount: 0,
    unit: null,
    topic: { id: 'topic-1', title: 'Comparing numbers' },
  };
}

export function session(over: Partial<PracticeSessionDetail> = {}): PracticeSessionDetail {
  return {
    id: SESSION,
    mode: 'MIXED',
    status: 'ACTIVE',
    title: 'Mixed practice',
    startedAt: '2026-11-13T10:00:00Z',
    completedAt: null,
    questions: [
      { order: 1, question: question(Q1, 'Which is the largest?'), answer: null },
      { order: 2, question: question(Q2, 'Which is the smallest?'), answer: null },
    ],
    correctCount: 0,
    answeredCount: 0,
    xpEarned: 0,
    ...over,
  };
}

export function feedback(over: Partial<PracticeAnswerFeedback> = {}): PracticeAnswerFeedback {
  return {
    questionId: Q1,
    isCorrect: false,
    scoreFraction: 0,
    correctAnswer: { type: 'SINGLE_CHOICE', correct: 'B' },
    explanation: 'Nine is bigger than two.',
    explanationAssets: [],
    xpAwarded: 2,
    topicMastery: 0.4,
    newAchievements: [],
    ...over,
  };
}
