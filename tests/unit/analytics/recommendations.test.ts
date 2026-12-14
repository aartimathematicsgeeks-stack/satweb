import { describe, expect, it } from 'vitest';
import {
  buildRecommendations,
  type RecommendationFacts,
  type TopicFact,
} from '@/server/modules/analytics/domain/recommendations';
import { bandFor, combine, performanceEntry } from '@/server/modules/analytics/domain/performance';

const topic = (over: Partial<TopicFact>): TopicFact => ({
  topicId: 't',
  title: 'Topic',
  chapterId: 'c1',
  subjectId: 's1',
  attempted: 0,
  correct: 0,
  mastery: 0,
  lastPracticedDate: null,
  questionsAvailable: 10,
  ...over,
});
const facts = (over: Partial<RecommendationFacts>): RecommendationFacts => ({
  studentName: 'Asha',
  today: '2026-11-13',
  topics: [],
  inProgressLessons: [],
  chapters: [],
  questionsAttempted: 0,
  questionsCorrect: 0,
  streak: { current: 0, lastActiveDate: null },
  mock: null,
  ...over,
});

describe('recommendation engine', () => {
  it('is honest when there is no data', () => {
    const recs = buildRecommendations(
      facts({
        chapters: [
          {
            chapterId: 'c2',
            title: 'Shapes',
            subjectId: 's1',
            order: 2,
            lessonCount: 3,
            firstLessonId: 'l1',
            started: false,
          },
        ],
      }),
    );
    expect(recs).toHaveLength(1);
    expect(recs[0]).toMatchObject({
      kind: 'START_CHAPTER',
      target: { chapterId: 'c2', lessonId: 'l1' },
      evidence: { attempted: 0 },
    });
    expect(recs[0].parentMessage).toContain("don't have enough information");
    expect(buildRecommendations(facts({}))).toEqual([]);
  });

  it('flags weak topics with evidence and contrasts them with a strong one', () => {
    const recs = buildRecommendations(
      facts({
        questionsAttempted: 18,
        questionsCorrect: 12,
        topics: [
          topic({
            topicId: 'eq',
            title: 'Equivalent Fractions',
            attempted: 10,
            correct: 9,
            mastery: 0.9,
          }),
          topic({
            topicId: 'cmp',
            title: 'Comparing Fractions',
            attempted: 8,
            correct: 3,
            mastery: 0.35,
          }),
        ],
      }),
    );
    expect(recs[0]).toMatchObject({
      kind: 'PRACTICE_TOPIC',
      target: { topicId: 'cmp' },
      evidence: { attempted: 8, correct: 3, accuracy: 0.38 },
      parentMessage:
        'Asha is doing well in Equivalent Fractions (9/10 correct) but needs more practice in Comparing Fractions (3/8 correct).',
    });
  });

  it('makes no weakness claim below MIN_ATTEMPTS_FOR_INSIGHT or without questions to practice', () => {
    const recs = buildRecommendations(
      facts({
        questionsAttempted: 6,
        topics: [
          topic({ topicId: 'few', attempted: 4, correct: 0, mastery: 0 }),
          topic({
            topicId: 'empty',
            attempted: 6,
            correct: 1,
            mastery: 0.1,
            questionsAvailable: 0,
          }),
        ],
      }),
    );
    expect(recs.filter((r) => r.kind === 'PRACTICE_TOPIC')).toEqual([]);
  });

  it('ranks streak, lessons, mock, revision and new chapters deterministically', () => {
    const f = facts({
      questionsAttempted: 40,
      questionsCorrect: 30,
      streak: { current: 4, lastActiveDate: '2026-11-12' },
      inProgressLessons: [
        {
          lessonId: 'old',
          title: 'Old',
          chapterId: 'c1',
          subjectId: 's1',
          sectionsCompleted: 1,
          sectionsTotal: 4,
          updatedAt: new Date('2026-11-01'),
        },
        {
          lessonId: 'new',
          title: 'New',
          chapterId: 'c1',
          subjectId: 's1',
          sectionsCompleted: 2,
          sectionsTotal: 5,
          updatedAt: new Date('2026-11-12'),
        },
      ],
      topics: [
        topic({
          topicId: 'stale',
          title: 'Decimals',
          attempted: 10,
          correct: 8,
          mastery: 0.8,
          lastPracticedDate: '2026-10-20',
        }),
      ],
      chapters: [
        {
          chapterId: 'c1',
          title: 'Fractions',
          subjectId: 's1',
          order: 1,
          lessonCount: 2,
          firstLessonId: 'old',
          started: true,
        },
        {
          chapterId: 'c9',
          title: 'Time',
          subjectId: 's1',
          order: 9,
          lessonCount: 1,
          firstLessonId: 'lt',
          started: false,
        },
      ],
      mock: { templateId: 'm1', title: 'Mock 1' },
    });
    const recs = buildRecommendations(f);
    expect(recs.map((r) => r.kind)).toEqual([
      'KEEP_STREAK',
      'CONTINUE_LESSON',
      'CONTINUE_LESSON',
      'TAKE_MOCK',
      'REVISE',
      'START_CHAPTER',
    ]);
    expect(recs[1].target.lessonId).toBe('new');
    expect(recs[4].evidence.daysSincePractice).toBe(24);
    expect(recs[3].evidence).toEqual({ attempted: 40, correct: 30, accuracy: 0.75 });
    expect(buildRecommendations(f)).toEqual(recs);
  });

  it('does not nag about a streak already extended today or below 2 days', () => {
    expect(
      buildRecommendations(
        facts({ questionsAttempted: 1, streak: { current: 4, lastActiveDate: '2026-11-13' } }),
      ).some((r) => r.kind === 'KEEP_STREAK'),
    ).toBe(false);
    expect(
      buildRecommendations(
        facts({ questionsAttempted: 1, streak: { current: 1, lastActiveDate: '2026-11-12' } }),
      ).some((r) => r.kind === 'KEEP_STREAK'),
    ).toBe(false);
  });
});

describe('performance bands', () => {
  it('needs MIN_ATTEMPTS_FOR_INSIGHT before any claim', () => {
    expect(performanceEntry('t', 'T', 4, 4, 1)).toMatchObject({
      band: 'NOT_ENOUGH_DATA',
      accuracy: null,
      mastery: null,
    });
    expect(bandFor(5, 0.8)).toBe('STRONG');
    expect(bandFor(5, 0.79)).toBe('DEVELOPING');
    expect(bandFor(5, 0.5)).toBe('DEVELOPING');
    expect(bandFor(5, 0.49)).toBe('NEEDS_PRACTICE');
    expect(performanceEntry('t', 'T', 8, 3, 0.35)).toMatchObject({
      accuracy: 0.375,
      band: 'NEEDS_PRACTICE',
    });
  });
  it('weights aggregate mastery by attempts', () => {
    expect(
      combine([
        { attempted: 10, correct: 9, mastery: 0.9 },
        { attempted: 30, correct: 10, mastery: 0.3 },
      ]),
    ).toEqual({ attempted: 40, correct: 19, mastery: 0.45 });
    expect(combine([])).toEqual({ attempted: 0, correct: 0, mastery: 0 });
  });
});
