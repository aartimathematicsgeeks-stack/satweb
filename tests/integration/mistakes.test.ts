import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestApp, type TestApp } from './harness';
import { studentFixture, uuid } from './fixtures';

const RIGHT = { type: 'SINGLE_CHOICE', optionKey: 'B' } as const;
const TRAPPED = { type: 'SINGLE_CHOICE', optionKey: 'A' } as const;

describe('Mistake Detective and the Review Lab', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  async function setup() {
    const f = await studentFixture(t);
    const ids: string[] = [];
    for (let i = 0; i < 4; i++)
      ids.push((await t.factory.publishedQuestion(f.a.topic.id)).question.id);
    // The first question knows why "A" is tempting.
    await t.prisma.questionVersion.updateMany({
      where: { questionId: ids[0] },
      data: {
        traps: [{ key: 'A', type: 'CALCULATION', why: 'You halved only the top number.' }],
        expectedTimeSec: 60,
      },
    });
    return { ...f, ids };
  }

  async function session(token: string, body: object) {
    return (await t.call('POST', '/api/v1/practice/sessions', { token, body }).expect(201)).body;
  }
  async function answer(token: string, sessionId: string, questionId: string, response: object) {
    return (
      await t
        .call('POST', `/api/v1/practice/sessions/${sessionId}/answers`, {
          token,
          body: { questionId, response, timeTakenMs: 30_000, idempotencyKey: uuid() },
        })
        .expect(200)
    ).body;
  }
  /** Makes every open retest due now. */
  const makeDue = () =>
    t.prisma.mistake.updateMany({ data: { nextReviewAt: new Date(Date.now() - 1000) } });

  it('diagnoses a miss, logs it, and closes it after three spaced retests', async () => {
    const f = await setup();
    const s = await session(f.token, { mode: 'TOPIC', topicId: f.a.topic.id, questionCount: 10 });
    const fb = await answer(f.token, s.id, f.ids[0]!, TRAPPED);
    expect(fb.isCorrect).toBe(false);
    expect(fb.mistake).toMatchObject({
      type: 'CALCULATION',
      why: 'You halved only the top number.',
      missCount: 1,
      reviewStep: 0,
      reviewSteps: 3,
    });
    // A right answer logs nothing; the stored feedback replays the diagnosis.
    const ok = await answer(f.token, s.id, f.ids[1]!, RIGHT);
    expect(ok.mistake).toBeNull();
    const detail = await t
      .call('GET', `/api/v1/practice/sessions/${s.id}`, { token: f.token })
      .expect(200);
    const missed = detail.body.questions.find(
      (q: { question: { questionId: string } }) => q.question.questionId === f.ids[0],
    );
    expect(missed.answer.reveal.mistake.type).toBe('CALCULATION');

    // The student says what happened instead.
    const mistakeId = fb.mistake.mistakeId as string;
    const reported = await t
      .call('POST', `/api/v1/mistakes/${mistakeId}/report`, {
        token: f.token,
        body: { type: 'GUESS' },
      })
      .expect(200);
    expect(reported.body).toMatchObject({ type: 'GUESS', diagnosis: 'CALCULATION' });

    // The error log and the leakage summary, for the student and the parent.
    const summary = await t
      .call('GET', '/api/v1/student/mistakes/summary', { token: f.token })
      .expect(200);
    expect(summary.body).toMatchObject({ open: 1, dueNow: 1, fixed: 0, missesInWindow: 1 });
    expect(summary.body.byType).toEqual({ GUESS: 1 });
    expect(summary.body.leaks[0]).toMatchObject({ misses: 1, topType: 'GUESS' });
    const parentView = await t
      .call('GET', `/api/v1/students/${f.student.id}/mistakes`, { token: f.parent.token })
      .expect(200);
    expect(parentView.body.items).toHaveLength(1);
    expect(parentView.body.items[0]).toMatchObject({ status: 'OPEN', due: true, missCount: 1 });
    const one = await t
      .call('GET', `/api/v1/student/mistakes/${mistakeId}`, { token: f.token })
      .expect(200);
    expect(one.body.response).toEqual(TRAPPED);
    expect(one.body.why).toBe('You halved only the top number.');
    expect(one.body.reveal.correctAnswer).toEqual({ type: 'SINGLE_CHOICE', correct: 'B' });

    // Retest 1 (now) and 2 use a fresh question on the skill; retest 3 is the original.
    const seen: string[] = [];
    for (const step of [1, 2, 3]) {
      if (step > 1) await makeDue();
      const r = await session(f.token, { mode: 'REVIEW', questionCount: 10 });
      expect(r.title).toBe('Review Lab');
      expect(r.questions).toHaveLength(1);
      const qid = r.questions[0].question.questionId as string;
      seen.push(qid);
      const res = await answer(f.token, r.id, qid, RIGHT);
      expect(res.mistake).toBeNull();
      expect(res.review).toMatchObject({ mistakeId, correct: true, reviewStep: step });
      expect(res.review.fixed).toBe(step === 3);
    }
    expect(seen[0]).not.toBe(f.ids[0]);
    expect(seen[1]).not.toBe(f.ids[0]);
    expect(seen[2]).toBe(f.ids[0]);

    const after = await t
      .call('GET', '/api/v1/student/mistakes/summary', { token: f.token })
      .expect(200);
    expect(after.body).toMatchObject({ open: 0, fixed: 1, fixedInWindow: 1, dueNow: 0 });
    await t
      .call('POST', '/api/v1/practice/sessions', {
        token: f.token,
        body: { mode: 'REVIEW', questionCount: 10 },
      })
      .expect(409);
  });

  it('starts over after a wrong retest and counts a repeat miss', async () => {
    const f = await setup();
    const s = await session(f.token, { mode: 'TOPIC', topicId: f.a.topic.id, questionCount: 10 });
    const fb = await answer(f.token, s.id, f.ids[0]!, TRAPPED);

    const r1 = await session(f.token, { mode: 'REVIEW', questionCount: 10 });
    const q1 = r1.questions[0].question.questionId as string;
    expect((await answer(f.token, r1.id, q1, RIGHT)).review.reviewStep).toBe(1);

    await makeDue();
    const r2 = await session(f.token, { mode: 'REVIEW', questionCount: 10 });
    const miss = await answer(f.token, r2.id, r2.questions[0].question.questionId, TRAPPED);
    expect(miss.review).toMatchObject({ correct: false, reviewStep: 0, fixed: false });
    const m = await t.prisma.mistake.findUniqueOrThrow({ where: { id: fb.mistake.mistakeId } });
    expect(m.reviewStep).toBe(0);
    expect(m.nextReviewAt.getTime()).toBeGreaterThan(Date.now() + 23 * 3600_000);
    // Retest misses are not logged as new mistakes.
    expect(await t.prisma.mistake.count()).toBe(1);

    // Missing the same question again in practice reopens it as a repeat.
    const s2 = await session(f.token, { mode: 'TOPIC', topicId: f.a.topic.id, questionCount: 10 });
    const again = await answer(f.token, s2.id, f.ids[0]!, TRAPPED);
    expect(again.mistake).toMatchObject({ mistakeId: fb.mistake.mistakeId, missCount: 2 });
  });

  it('keeps each family’s error log private', async () => {
    const f = await setup();
    const other = await studentFixture(t, { parentName: 'Other' });
    const s = await session(f.token, { mode: 'TOPIC', topicId: f.a.topic.id, questionCount: 10 });
    const fb = await answer(f.token, s.id, f.ids[0]!, TRAPPED);
    const id = fb.mistake.mistakeId as string;
    await t.call('GET', `/api/v1/student/mistakes/${id}`, { token: other.token }).expect(404);
    await t
      .call('POST', `/api/v1/mistakes/${id}/report`, {
        token: other.token,
        body: { type: 'GUESS' },
      })
      .expect(404);
    await t
      .call('GET', `/api/v1/students/${f.student.id}/mistakes/summary`, {
        token: other.parent.token,
      })
      .expect(404);
  });
});
