import type { ExamAttemptState, ExamResultDetail, StudentQuestionDto } from '@/shared/types';

export const ATTEMPT_ID = '00000000-0000-4000-8000-0000000000a1';

export function question(n: number, over: Partial<StudentQuestionDto> = {}): StudentQuestionDto {
  return {
    questionId: `00000000-0000-4000-8000-0000000001${String(n).padStart(2, '0')}`,
    versionId: `00000000-0000-4000-8000-0000000002${String(n).padStart(2, '0')}`,
    type: 'SINGLE_CHOICE',
    format: 'TEXT',
    difficulty: 'EASY',
    stem: `Stem of question ${n}`,
    options: [
      { key: 'A', label: `Alpha ${n}`, imageUrl: null, side: null },
      { key: 'B', label: `Beta ${n}`, imageUrl: null, side: null },
    ],
    assets: [],
    marks: 1,
    expectedTimeSec: 30,
    hasHint: false,
    blankCount: 0,
    unit: null,
    topic: { id: 'topic-1', title: 'Linear equations' },
    ...over,
  };
}

export function attemptState(over: Partial<ExamAttemptState> = {}): ExamAttemptState {
  return {
    id: ATTEMPT_ID,
    templateId: 'tpl-1',
    title: 'SAT Practice Test 1',
    status: 'IN_PROGRESS',
    pausePolicy: 'NONE',
    pausesRemaining: 0,
    startedAt: '2026-11-13T10:00:00Z',
    deadlineAt: '2026-11-13T11:00:00Z',
    serverNow: '2026-11-13T10:00:00Z',
    remainingMs: 30 * 60_000,
    sections: [{ id: 's1', title: 'Section A', instructions: null }],
    questions: [1, 2, 3].map((n) => ({
      attemptQuestionId: `aq-${n}`,
      order: n,
      sectionId: 's1',
      marks: 1,
      negativeMarks: 0,
      question: question(n),
    })),
    answers: [],
    ...over,
  };
}

export function result(): ExamResultDetail {
  const reveal = (isCorrect: boolean) => ({
    isCorrect,
    scoreFraction: isCorrect ? 1 : 0,
    correctAnswer: { type: 'SINGLE_CHOICE' as const, correct: 'A' },
    explanation: 'Because alpha.',
    explanationAssets: [],
  });
  return {
    attemptId: ATTEMPT_ID,
    templateId: 'tpl-1',
    title: 'SAT Practice Test 1',
    status: 'SUBMITTED',
    submittedAt: '2026-11-13T10:40:00Z',
    score: 1.75,
    maxScore: 3,
    percentage: 58.3,
    correct: 1,
    incorrect: 1,
    unanswered: 1,
    timeSpentSec: 1500,
    sections: [
      {
        sectionId: 's1',
        title: 'Section A',
        score: 1.75,
        maxScore: 3,
        correct: 1,
        incorrect: 1,
        unanswered: 1,
      },
    ],
    subjects: [{ subjectId: 'sub', name: 'Math', score: 1.75, maxScore: 3, accuracy: 0.5 }],
    topics: [
      { topicId: 'topic-1', title: 'Linear equations', correct: 1, total: 3, accuracy: 0.33 },
    ],
    questions: [
      {
        attemptQuestionId: 'aq-1',
        order: 1,
        question: question(1),
        response: { type: 'SINGLE_CHOICE', optionKey: 'A' },
        marksAwarded: 1,
        reveal: reveal(true),
      },
      {
        attemptQuestionId: 'aq-2',
        order: 2,
        question: question(2),
        response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
        marksAwarded: -0.25,
        reveal: reveal(false),
      },
      {
        attemptQuestionId: 'aq-3',
        order: 3,
        question: question(3),
        response: null,
        marksAwarded: 0,
        reveal: reveal(false),
      },
    ],
    recommendations: [
      {
        kind: 'PRACTICE_TOPIC',
        title: 'Practice Linear equations',
        reason: 'You got 1 of 3 fraction questions right in this test.',
        parentMessage: '',
        priority: 1,
        target: { topicId: 'topic-1' },
        evidence: { attempted: 3, correct: 1 },
      },
    ],
    isPersonalBest: true,
  };
}
