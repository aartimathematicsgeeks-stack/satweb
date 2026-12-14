/**
 * Deterministic, rule-based recommendation engine. Every recommendation is derived from
 * the student's real data and carries the numbers behind it in `evidence`.
 * With no data, the engine says so honestly and suggests a first step — it never guesses.
 *
 * Rules (priority → higher first; ties broken by kind then target id for determinism):
 *  1. PRACTICE_TOPIC (90–99): topics with ≥ MIN_ATTEMPTS_FOR_INSIGHT attempts and mastery < MASTERY_WEAK
 *     that still have questions to practice. Lower mastery → higher priority.
 *  2. KEEP_STREAK (85): streak ≥ 2 days that will break unless the student is active today.
 *  3. CONTINUE_LESSON (80, −1 per older lesson): lessons in progress, most recent first (max 2).
 *  4. TAKE_MOCK (70): ≥ MOCK_READY_QUESTIONS practice answers and a published mock not yet attempted.
 *  5. REVISE (60): solid topics (mastery ≥ MASTERY_WEAK, enough attempts) not practiced for ≥ STALE_DAYS.
 *  6. START_CHAPTER (50, −1 per chapter order): in-scope chapters with lessons and no activity yet (max 2).
 *  0. No activity at all → one honest "get started" recommendation.
 */
import { MASTERY_STRONG, MASTERY_WEAK, MIN_ATTEMPTS_FOR_INSIGHT } from '@/shared/constants';
import type { RecommendationDto } from '@/shared/types';
import { addDays, daysBetween } from '@/server/lib/dates';

export const STALE_DAYS = 14;
export const MOCK_READY_QUESTIONS = 30;
export const MAX_RECOMMENDATIONS = 6;

export interface TopicFact {
  topicId: string;
  title: string;
  chapterId: string;
  subjectId: string;
  attempted: number;
  correct: number;
  mastery: number;
  /** Student-local date of last practice (YYYY-MM-DD) or null. */
  lastPracticedDate: string | null;
  questionsAvailable: number;
}
export interface LessonFact {
  lessonId: string;
  title: string;
  chapterId: string;
  subjectId: string;
  sectionsCompleted: number;
  sectionsTotal: number;
  updatedAt: Date;
}
export interface ChapterFact {
  chapterId: string;
  title: string;
  subjectId: string;
  order: number;
  lessonCount: number;
  firstLessonId: string | null;
  /** Any lesson progress or question attempts in this chapter. */
  started: boolean;
}
export interface RecommendationFacts {
  studentName: string;
  today: string;
  topics: TopicFact[];
  inProgressLessons: LessonFact[];
  chapters: ChapterFact[];
  questionsAttempted: number;
  questionsCorrect: number;
  streak: { current: number; lastActiveDate: string | null };
  mock: { templateId: string; title: string } | null;
}

const ratio = (c: number, a: number) => (a > 0 ? Math.round((c / a) * 100) / 100 : 0);
const frac = (t: TopicFact) => `${t.correct}/${t.attempted} correct`;

function strongTopicFor(weak: TopicFact, topics: TopicFact[]): TopicFact | null {
  const strong = topics
    .filter(
      (t) =>
        t.topicId !== weak.topicId &&
        t.attempted >= MIN_ATTEMPTS_FOR_INSIGHT &&
        t.mastery >= MASTERY_STRONG,
    )
    .sort((a, b) => {
      const sameA = a.subjectId === weak.subjectId ? 0 : 1;
      const sameB = b.subjectId === weak.subjectId ? 0 : 1;
      return sameA - sameB || b.mastery - a.mastery || a.topicId.localeCompare(b.topicId);
    });
  return strong[0] ?? null;
}

export function buildRecommendations(f: RecommendationFacts): RecommendationDto[] {
  const recs: RecommendationDto[] = [];
  const name = f.studentName;
  const hasActivity =
    f.questionsAttempted > 0 ||
    f.inProgressLessons.length > 0 ||
    f.topics.some((t) => t.attempted > 0) ||
    f.chapters.some((c) => c.started);

  if (!hasActivity) {
    const firstChapter = [...f.chapters]
      .filter((c) => c.lessonCount > 0)
      .sort((a, b) => a.order - b.order || a.chapterId.localeCompare(b.chapterId))[0];
    const firstTopic = [...f.topics].filter((t) => t.questionsAvailable > 0)[0];
    if (firstChapter) {
      recs.push({
        kind: 'START_CHAPTER',
        title: `Start "${firstChapter.title}"`,
        reason: "You're just getting started. Begin with this domain's first lesson.",
        parentMessage: `${name} hasn't completed any activities yet, so we don't have enough information to judge strengths or weaknesses. A good first step is the "${firstChapter.title}" chapter.`,
        priority: 50,
        target: {
          subjectId: firstChapter.subjectId,
          chapterId: firstChapter.chapterId,
          ...(firstChapter.firstLessonId ? { lessonId: firstChapter.firstLessonId } : {}),
        },
        evidence: { attempted: 0 },
      });
    } else if (firstTopic) {
      recs.push({
        kind: 'PRACTICE_TOPIC',
        title: `Try some ${firstTopic.title} questions`,
        reason: "You're just getting started. Try a few practice questions to warm up.",
        parentMessage: `${name} hasn't answered any questions yet, so we don't have enough information to judge strengths or weaknesses. A good first step is practicing "${firstTopic.title}".`,
        priority: 50,
        target: {
          subjectId: firstTopic.subjectId,
          chapterId: firstTopic.chapterId,
          topicId: firstTopic.topicId,
        },
        evidence: { attempted: 0 },
      });
    }
    return recs;
  }

  // 1. Weak topics
  const weak = f.topics
    .filter(
      (t) =>
        t.attempted >= MIN_ATTEMPTS_FOR_INSIGHT &&
        t.mastery < MASTERY_WEAK &&
        t.questionsAvailable > 0,
    )
    .sort((a, b) => a.mastery - b.mastery || a.topicId.localeCompare(b.topicId))
    .slice(0, 3);
  for (const t of weak) {
    const strong = strongTopicFor(t, f.topics);
    recs.push({
      kind: 'PRACTICE_TOPIC',
      title: `Practice ${t.title}`,
      reason: `You got ${t.correct} of ${t.attempted} questions right in ${t.title}. A bit more practice will make it click.`,
      parentMessage: strong
        ? `${name} is doing well in ${strong.title} (${frac(strong)}) but needs more practice in ${t.title} (${frac(t)}).`
        : `${name} needs more practice in ${t.title} (${frac(t)}).`,
      priority: 90 + Math.round((MASTERY_WEAK - t.mastery) * 18),
      target: { subjectId: t.subjectId, chapterId: t.chapterId, topicId: t.topicId },
      evidence: {
        attempted: t.attempted,
        correct: t.correct,
        accuracy: ratio(t.correct, t.attempted),
      },
    });
  }

  // 2. Streak at risk
  if (
    f.streak.current >= 2 &&
    f.streak.lastActiveDate &&
    addDays(f.streak.lastActiveDate, 1) === f.today
  ) {
    recs.push({
      kind: 'KEEP_STREAK',
      title: `Keep your ${f.streak.current}-day streak going`,
      reason: `You've learned ${f.streak.current} days in a row. Do one activity today to keep your streak.`,
      parentMessage: `${name} has a ${f.streak.current}-day learning streak that ends today unless they do a short activity.`,
      priority: 85,
      target: {},
      evidence: { daysSincePractice: 1 },
    });
  }

  // 3. Lessons in progress
  [...f.inProgressLessons]
    .sort(
      (a, b) =>
        b.updatedAt.getTime() - a.updatedAt.getTime() || a.lessonId.localeCompare(b.lessonId),
    )
    .slice(0, 2)
    .forEach((l, i) => {
      recs.push({
        kind: 'CONTINUE_LESSON',
        title: `Continue "${l.title}"`,
        reason: `You've finished ${l.sectionsCompleted} of ${l.sectionsTotal} parts of this lesson. Pick up where you left off.`,
        parentMessage: `${name} is part-way through the lesson "${l.title}" (${l.sectionsCompleted} of ${l.sectionsTotal} sections done).`,
        priority: 80 - i,
        target: { subjectId: l.subjectId, chapterId: l.chapterId, lessonId: l.lessonId },
        evidence: {},
      });
    });

  // 4. Mock test readiness
  if (f.mock && f.questionsAttempted >= MOCK_READY_QUESTIONS) {
    recs.push({
      kind: 'TAKE_MOCK',
      title: `Try the mock test "${f.mock.title}"`,
      reason: `You've answered ${f.questionsAttempted} practice questions. You're ready to try a full-length practice test.`,
      parentMessage: `${name} has answered ${f.questionsAttempted} practice questions (${Math.round(ratio(f.questionsCorrect, f.questionsAttempted) * 100)}% correct) and is ready for a timed mock test.`,
      priority: 70,
      target: { examTemplateId: f.mock.templateId },
      evidence: {
        attempted: f.questionsAttempted,
        correct: f.questionsCorrect,
        accuracy: ratio(f.questionsCorrect, f.questionsAttempted),
      },
    });
  }

  // 5. Stale topics worth revising
  f.topics
    .filter(
      (t) =>
        t.attempted >= MIN_ATTEMPTS_FOR_INSIGHT &&
        t.mastery >= MASTERY_WEAK &&
        t.lastPracticedDate !== null &&
        daysBetween(t.lastPracticedDate, f.today) >= STALE_DAYS &&
        t.questionsAvailable > 0,
    )
    .map((t) => ({ t, days: daysBetween(t.lastPracticedDate as string, f.today) }))
    .sort((a, b) => b.days - a.days || a.t.topicId.localeCompare(b.t.topicId))
    .slice(0, 2)
    .forEach(({ t, days }) => {
      recs.push({
        kind: 'REVISE',
        title: `Review ${t.title}`,
        reason: `It's been ${days} days since you practiced ${t.title}. A quick review keeps it fresh.`,
        parentMessage: `${name} knew ${t.title} well (${frac(t)}) but hasn't practiced it for ${days} days.`,
        priority: 60,
        target: { subjectId: t.subjectId, chapterId: t.chapterId, topicId: t.topicId },
        evidence: {
          attempted: t.attempted,
          correct: t.correct,
          accuracy: ratio(t.correct, t.attempted),
          daysSincePractice: days,
        },
      });
    });

  // 6. Chapters not yet started
  f.chapters
    .filter((c) => !c.started && c.lessonCount > 0)
    .sort((a, b) => a.order - b.order || a.chapterId.localeCompare(b.chapterId))
    .slice(0, 2)
    .forEach((c, i) => {
      recs.push({
        kind: 'START_CHAPTER',
        title: `Start "${c.title}"`,
        reason: `You haven't explored "${c.title}" yet. It has ${c.lessonCount} lesson${c.lessonCount === 1 ? '' : 's'} waiting for you.`,
        parentMessage: `${name} hasn't started the "${c.title}" chapter yet.`,
        priority: 50 - i,
        target: {
          subjectId: c.subjectId,
          chapterId: c.chapterId,
          ...(c.firstLessonId ? { lessonId: c.firstLessonId } : {}),
        },
        evidence: { attempted: 0 },
      });
    });

  const targetKey = (r: RecommendationDto) =>
    r.target.topicId ?? r.target.lessonId ?? r.target.chapterId ?? r.target.examTemplateId ?? '';
  return recs
    .sort(
      (a, b) =>
        b.priority - a.priority ||
        a.kind.localeCompare(b.kind) ||
        targetKey(a).localeCompare(targetKey(b)),
    )
    .slice(0, MAX_RECOMMENDATIONS);
}
