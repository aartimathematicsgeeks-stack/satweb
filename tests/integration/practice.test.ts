import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { FREE_TIER } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';
import { studentFixture, uuid } from './fixtures';

const RIGHT = { type: 'SINGLE_CHOICE', optionKey: 'B' } as const;
const WRONG = { type: 'SINGLE_CHOICE', optionKey: 'A' } as const;

describe('Practice engine', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  async function topicSession(token: string, topicId: string, questionCount = 10) {
    const res = await t
      .call('POST', '/api/v1/practice/sessions', {
        token,
        body: { mode: 'TOPIC', topicId, questionCount },
      })
      .expect(201);
    return res.body;
  }

  it('never leaks answer keys, explanations or hints before answering', async () => {
    const f = await studentFixture(t);
    for (let i = 0; i < 3; i++) await t.factory.publishedQuestion(f.a.topic.id);
    const s = await topicSession(f.token, f.a.topic.id);
    expect(s.questions).toHaveLength(3);
    const raw = JSON.stringify(s);
    for (const secret of [
      'answerKey',
      'correctAnswer',
      'Multiply numerator',
      'Try doubling',
      '"correct"',
    ])
      expect(raw).not.toContain(secret);
    expect(
      s.questions.every(
        (q: { answer: unknown; question: { hasHint: boolean } }) =>
          q.answer === null && q.question.hasHint,
      ),
    ).toBe(true);

    const qid = s.questions[0].question.questionId;
    await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/answers`, {
        token: f.token,
        body: { questionId: qid, response: RIGHT, timeTakenMs: 4000, idempotencyKey: uuid() },
      })
      .expect(200);
    const detail = await t
      .call('GET', `/api/v1/practice/sessions/${s.id}`, { token: f.token })
      .expect(200);
    const answered = detail.body.questions.filter((q: { answer: unknown }) => q.answer);
    expect(answered).toHaveLength(1);
    expect(answered[0].answer.reveal.correctAnswer).toEqual({
      type: 'SINGLE_CHOICE',
      correct: 'B',
    });
    const unanswered = detail.body.questions.filter((q: { answer: unknown }) => !q.answer);
    expect(JSON.stringify(unanswered)).not.toContain('Multiply numerator');
  });

  it('is idempotent per key, rejects a second different answer, and scores server-side', async () => {
    const f = await studentFixture(t);
    await t.factory.publishedQuestion(f.a.topic.id, { difficulty: 'HARD' });
    const s = await topicSession(f.token, f.a.topic.id);
    const qid = s.questions[0].question.questionId;
    const key = uuid();
    const url = `/api/v1/practice/sessions/${s.id}/answers`;
    const body = { questionId: qid, response: RIGHT, timeTakenMs: 5000, idempotencyKey: key };

    // Concurrent retries of the same request → one attempt, identical feedback.
    const [a, b] = await Promise.all([
      t.call('POST', url, { token: f.token, body }),
      t.call('POST', url, { token: f.token, body }),
    ]);
    expect(a.status).toBe(200);
    expect(b.status).toBe(200);
    expect(b.body).toEqual(a.body);
    expect(a.body).toMatchObject({
      isCorrect: true,
      scoreFraction: 1,
      xpAwarded: 15,
      questionId: qid,
    });
    const replay = await t.call('POST', url, { token: f.token, body }).expect(200);
    expect(replay.body).toEqual(a.body);
    expect(await t.prisma.questionAttempt.count({ where: { sessionId: s.id } })).toBe(1);

    const second = await t
      .call('POST', url, {
        token: f.token,
        body: { ...body, response: WRONG, idempotencyKey: uuid() },
      })
      .expect(409);
    expect(second.body.error.code).toBe('CONFLICT');
    // Client-claimed correctness is impossible: the server evaluated the response itself.
    const progress = await t.prisma.studentProgress.findFirstOrThrow({
      where: { studentId: f.student.id },
    });
    expect(progress).toMatchObject({ questionsAttempted: 1, questionsCorrect: 1, totalXp: 15 });
  });

  it('halves XP after a hint and 404s when a question has no hint', async () => {
    const f = await studentFixture(t);
    await t.factory.publishedQuestion(f.a.topic.id, { difficulty: 'EASY' });
    const s = await topicSession(f.token, f.a.topic.id);
    const qid = s.questions[0].question.questionId;
    const hint = await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/hint`, {
        token: f.token,
        body: { questionId: qid },
      })
      .expect(200);
    expect(hint.body).toEqual({ hint: 'Try doubling both numbers.' });
    const res = await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/answers`, {
        token: f.token,
        body: { questionId: qid, response: RIGHT, timeTakenMs: 1000, idempotencyKey: uuid() },
      })
      .expect(200);
    expect(res.body.xpAwarded).toBe(5);

    const f2 = await studentFixture(t);
    await t.factory.publishedQuestion(f2.a.topic.id, { hint: null });
    const s2 = await topicSession(f2.token, f2.a.topic.id);
    await t
      .call('POST', `/api/v1/practice/sessions/${s2.id}/hint`, {
        token: f2.token,
        body: { questionId: s2.questions[0].question.questionId },
      })
      .expect(404);
    // Another student's session is invisible.
    await t.call('GET', `/api/v1/practice/sessions/${s.id}`, { token: f2.token }).expect(404);
  });

  it('enforces the free-tier daily cap unless the parent has practice.unlimited', async () => {
    const f = await studentFixture(t);
    const { question, version } = await t.factory.publishedQuestion(f.a.topic.id);
    await t.factory.publishedQuestion(f.a.topic.id);
    // FREE_TIER.practiceQuestionsPerDay answers already given today in earlier sessions.
    for (let i = 0; i < FREE_TIER.practiceQuestionsPerDay; i++) {
      const old = await t.prisma.practiceSession.create({
        data: {
          studentId: f.student.id,
          gradeId: f.student.gradeId,
          mode: 'TOPIC',
          title: 'old',
          questionCount: 1,
        },
      });
      await t.prisma.questionAttempt.create({
        data: {
          studentId: f.student.id,
          sessionId: old.id,
          questionId: question.id,
          questionVersionId: version.id,
          topicId: f.a.topic.id,
          response: RIGHT,
          isCorrect: true,
          scoreFraction: 1,
          timeTakenMs: 1000,
          idempotencyKey: uuid(),
        },
      });
    }
    const s = await topicSession(f.token, f.a.topic.id);
    const body = {
      questionId: s.questions[0].question.questionId,
      response: RIGHT,
      timeTakenMs: 1000,
      idempotencyKey: uuid(),
    };
    const capped = await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/answers`, { token: f.token, body })
      .expect(402);
    expect(capped.body.error.code).toBe('ENTITLEMENT_REQUIRED');

    // The parent is told (once a day in the app); no email without product-email consent.
    const parentId = f.parent.user.id;
    const notes = () =>
      t.prisma.notification.findMany({ where: { userId: parentId, type: 'SUBSCRIPTION' } });
    const nudges = () =>
      t.prisma.emailOutbox.findMany({ where: { userId: parentId, template: 'upgrade-nudge' } });
    expect(await notes()).toHaveLength(1);
    expect((await notes())[0]!.title).toMatch(/finished today’s free practice/);
    expect(await nudges()).toHaveLength(0);

    // With product-email consent: one email, and repeats stay deduplicated.
    await t.prisma.consentRecord.create({
      data: { userId: parentId, type: 'PRODUCT_EMAILS', version: '2026-11-16', granted: true },
    });
    for (let i = 0; i < 2; i++)
      await t
        .call('POST', `/api/v1/practice/sessions/${s.id}/answers`, {
          token: f.token,
          body: { ...body, idempotencyKey: uuid() },
        })
        .expect(402);
    expect(await notes()).toHaveLength(1);
    const sent = await nudges();
    expect(sent).toHaveLength(1);
    expect(sent[0]!.subject).toMatch(/reached a free-plan limit/);

    await t.prisma.entitlement.create({
      data: { userId: f.parent.user.id, featureKey: 'practice.unlimited', source: 'ADMIN' },
    });
    await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/answers`, { token: f.token, body })
      .expect(200);
  });

  it('returns 409 with a friendly message when no questions exist, and 404 outside scope', async () => {
    const f = await studentFixture(t);
    const res = await t
      .call('POST', '/api/v1/practice/sessions', {
        token: f.token,
        body: { mode: 'TOPIC', topicId: f.a.topic.id },
      })
      .expect(409);
    expect(res.body.error.message).toMatch(/don't have practice questions/);
    const other = await studentFixture(t, { gradeLevel: 4 });
    await t
      .call('POST', '/api/v1/practice/sessions', {
        token: f.token,
        body: { mode: 'TOPIC', topicId: other.a.topic.id },
      })
      .expect(404);
    await t
      .call('POST', '/api/v1/practice/sessions', { token: f.token, body: { mode: 'CHAPTER' } })
      .expect(400);
  });

  it('supports every mode and targets weak topics from real mastery', async () => {
    const f = await studentFixture(t);
    for (const d of ['EASY', 'MEDIUM', 'HARD', 'CHALLENGE'] as const) {
      await t.factory.publishedQuestion(f.a.topic.id, { difficulty: d });
      await t.factory.publishedQuestion(f.a.topic2.id, { difficulty: d });
    }
    const make = (body: object) =>
      t.call('POST', '/api/v1/practice/sessions', { token: f.token, body }).expect(201);
    expect(
      (await make({ mode: 'CHAPTER', chapterId: f.a.chapter.id, questionCount: 4 })).body.questions,
    ).toHaveLength(4);
    expect(
      (await make({ mode: 'SUBJECT', subjectId: f.a.subject.id })).body.questions,
    ).toHaveLength(8);
    expect((await make({ mode: 'MIXED', questionCount: 5 })).body.questions).toHaveLength(5);
    const hard = await make({ mode: 'DIFFICULT' });
    expect(
      hard.body.questions.every((q: { question: { difficulty: string } }) =>
        ['HARD', 'CHALLENGE'].includes(q.question.difficulty),
      ),
    ).toBe(true);
    const assessment = await make({
      mode: 'CHAPTER_ASSESSMENT',
      chapterId: f.a.chapter.id,
      questionCount: 8,
    });
    expect(
      assessment.body.questions.map(
        (q: { question: { difficulty: string } }) => q.question.difficulty,
      ),
    ).toEqual(['EASY', 'EASY', 'MEDIUM', 'MEDIUM', 'HARD', 'HARD', 'CHALLENGE', 'CHALLENGE']);

    await t.prisma.studentTopicProgress.create({
      data: {
        studentId: f.student.id,
        topicId: f.a.topic2.id,
        attempted: 6,
        correct: 1,
        mastery: 0.2,
      },
    });
    await t.prisma.studentTopicProgress.create({
      data: {
        studentId: f.student.id,
        topicId: f.a.topic.id,
        attempted: 6,
        correct: 6,
        mastery: 0.95,
      },
    });
    const weak = await make({ mode: 'WEAK_TOPICS' });
    expect(weak.body.title).toBe('Strengthen weak topics');
    expect(
      weak.body.questions.every(
        (q: { question: { topic: { id: string } } }) => q.question.topic.id === f.a.topic2.id,
      ),
    ).toBe(true);
  });

  it('completes idempotently with a summary and refuses answers afterwards', async () => {
    const f = await studentFixture(t);
    await t.factory.publishedQuestion(f.a.topic.id);
    await t.factory.publishedQuestion(f.a.topic.id);
    const s = await topicSession(f.token, f.a.topic.id);
    await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/answers`, {
        token: f.token,
        body: {
          questionId: s.questions[0].question.questionId,
          response: RIGHT,
          timeTakenMs: 3000,
          idempotencyKey: uuid(),
        },
      })
      .expect(200);
    const [c1, c2] = await Promise.all([
      t.call('POST', `/api/v1/practice/sessions/${s.id}/complete`, { token: f.token }),
      t.call('POST', `/api/v1/practice/sessions/${s.id}/complete`, { token: f.token }),
    ]);
    expect(c1.status).toBe(200);
    expect(c2.status).toBe(200);
    expect(c1.body).toMatchObject({
      total: 2,
      answered: 1,
      correct: 1,
      accuracy: 1,
      timeSpentSec: 3,
      xpEarned: 20,
    });
    expect(c1.body.topicBreakdown).toEqual([
      { topicId: f.a.topic.id, title: 'Equivalent Fractions', attempted: 1, correct: 1 },
    ]);
    expect(c2.body.xpEarned).toBe(20);
    expect(await t.prisma.xPTransaction.count({ where: { sourceType: 'PRACTICE_SESSION' } })).toBe(
      1,
    );
    await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/answers`, {
        token: f.token,
        body: {
          questionId: s.questions[1].question.questionId,
          response: RIGHT,
          timeTakenMs: 3000,
          idempotencyKey: uuid(),
        },
      })
      .expect(409);
    const list = await t
      .call('GET', '/api/v1/practice/sessions?mode=TOPIC', { token: f.token })
      .expect(200);
    expect(list.body).toMatchObject({
      total: 1,
      page: 1,
      items: [{ id: s.id, status: 'COMPLETED', correct: 1, total: 2 }],
    });
  });

  it('daily challenge is deterministic per (date, grade) and one run per student per day', async () => {
    const a = await studentFixture(t);
    for (let i = 0; i < 8; i++)
      await t.factory.publishedQuestion(i % 2 ? a.a.topic.id : a.a.topic2.id);
    // Second student in the same grade (different parent/curriculum).
    const parent2 = await t.factory.parent();
    const b = await t.factory.student(parent2.user.parentProfile!.id, parent2.user.id, a.a);

    const s1 = await t
      .call('POST', '/api/v1/practice/sessions', {
        token: a.token,
        body: { mode: 'DAILY_CHALLENGE' },
      })
      .expect(201);
    const again = await t
      .call('POST', '/api/v1/practice/sessions', {
        token: a.token,
        body: { mode: 'DAILY_CHALLENGE' },
      })
      .expect(201);
    expect(again.body.id).toBe(s1.body.id);
    const s2 = await t
      .call('POST', '/api/v1/practice/sessions', {
        token: b.token,
        body: { mode: 'DAILY_CHALLENGE' },
      })
      .expect(201);
    const ids = (s: { questions: { question: { questionId: string } }[] }) =>
      s.questions.map((q) => q.question.questionId);
    expect(ids(s2.body)).toEqual(ids(s1.body));
    expect(ids(s1.body)).toHaveLength(5);

    // Regenerating for the same (date, grade) yields the same set.
    const stored = await t.prisma.dailyChallenge.findFirstOrThrow();
    await t.prisma.dailyChallengeRun.deleteMany({});
    await t.prisma.dailyChallenge.deleteMany({});
    const status = await t
      .call('GET', '/api/v1/practice/daily-challenge', { token: a.token })
      .expect(200);
    expect((await t.prisma.dailyChallenge.findFirstOrThrow()).questionIds).toEqual(
      stored.questionIds,
    );
    expect(status.body).toMatchObject({
      questionCount: 5,
      completed: false,
      sessionId: null,
      correct: null,
    });

    // Complete today's run → status reflects it and the daily counter/XP is awarded once.
    const run = await t
      .call('POST', '/api/v1/practice/sessions', {
        token: a.token,
        body: { mode: 'DAILY_CHALLENGE' },
      })
      .expect(201);
    for (const q of run.body.questions)
      await t
        .call('POST', `/api/v1/practice/sessions/${run.body.id}/answers`, {
          token: a.token,
          body: {
            questionId: q.question.questionId,
            response: RIGHT,
            timeTakenMs: 1000,
            idempotencyKey: uuid(),
          },
        })
        .expect(200);
    await t
      .call('POST', `/api/v1/practice/sessions/${run.body.id}/complete`, { token: a.token })
      .expect(200);
    const done = await t
      .call('GET', '/api/v1/practice/daily-challenge', { token: a.token })
      .expect(200);
    expect(done.body).toMatchObject({ completed: true, sessionId: run.body.id, correct: 5 });
    const p = await t.prisma.studentProgress.findFirstOrThrow({
      where: { studentId: a.student.id },
    });
    expect(p.dailyChallengesCompleted).toBe(1);
  });

  it('weights everyday practice by the child’s level and suggests changes to the parent only', async () => {
    const f = await studentFixture(t);
    for (const difficulty of ['EASY', 'MEDIUM', 'HARD'] as const)
      for (let i = 0; i < 20; i++) await t.factory.publishedQuestion(f.a.topic.id, { difficulty });
    const parentToken = f.parent.token;
    const setLevel = async (practiceLevel: string) => {
      const res = await t
        .call('PATCH', `/api/v1/students/${f.student.id}`, {
          token: parentToken,
          body: { practiceLevel },
        })
        .expect(200);
      expect(res.body.practiceLevel).toBe(practiceLevel);
    };
    const tally = async (session: { questions: { question: { questionId: string } }[] }) => {
      const rows = await t.prisma.question.findMany({
        where: { id: { in: session.questions.map((q) => q.question.questionId) } },
        select: { publishedVersion: { select: { difficulty: true } } },
      });
      const out: Record<string, number> = { EASY: 0, MEDIUM: 0, HARD: 0 };
      for (const r of rows) out[r.publishedVersion!.difficulty]!++;
      return out;
    };

    const fresh = await t.prisma.studentProfile.findUniqueOrThrow({ where: { id: f.student.id } });
    expect(fresh.practiceLevel).toBe('STANDARD');
    expect(await tally(await topicSession(f.token, f.a.topic.id, 20))).toEqual({
      EASY: 6,
      MEDIUM: 9,
      HARD: 5,
    });

    await setLevel('ADVANCED');
    expect(await tally(await topicSession(f.token, f.a.topic.id, 20))).toEqual({
      EASY: 2,
      MEDIUM: 7,
      HARD: 11,
    });

    // Challenge mode keeps its own pool whatever the level.
    const challenge = await t
      .call('POST', '/api/v1/practice/sessions', {
        token: f.token,
        body: { mode: 'DIFFICULT', topicId: f.a.topic.id, questionCount: 10 },
      })
      .expect(201);
    expect((await tally(challenge.body)).HARD).toBe(10);

    // 30 right answers at Foundation → the parent is asked about Standard; the child sees nothing.
    await setLevel('FOUNDATION');
    const stamped = await t.prisma.studentProfile.findUniqueOrThrow({
      where: { id: f.student.id },
    });
    expect(stamped.practiceLevelSetAt).not.toBeNull();
    for (const s of [
      await topicSession(f.token, f.a.topic.id, 15),
      await topicSession(f.token, f.a.topic.id, 15),
    ]) {
      const versions = await t.prisma.practiceSessionQuestion.findMany({
        where: { sessionId: s.id },
      });
      await t.prisma.questionAttempt.createMany({
        data: versions.map((v) => ({
          studentId: f.student.id,
          sessionId: s.id,
          questionId: v.questionId,
          questionVersionId: v.questionVersionId,
          topicId: f.a.topic.id,
          response: RIGHT,
          isCorrect: true,
          scoreFraction: 1,
          timeTakenMs: 3000,
          idempotencyKey: uuid(),
        })),
      });
    }
    const overview = await t
      .call('GET', `/api/v1/students/${f.student.id}/overview`, { token: parentToken })
      .expect(200);
    expect(overview.body.levelSuggestion).toEqual({
      direction: 'UP',
      to: 'STANDARD',
      accuracyPercent: 100,
      answers: 30,
    });
    const asChild = await t
      .call('GET', `/api/v1/students/${f.student.id}/overview`, { token: f.token })
      .expect(200);
    expect(asChild.body.levelSuggestion).toBeNull();

    // Changing the level starts the count again.
    await setLevel('STANDARD');
    const after = await t
      .call('GET', `/api/v1/students/${f.student.id}/overview`, { token: parentToken })
      .expect(200);
    expect(after.body.levelSuggestion).toBeNull();
  });
});
