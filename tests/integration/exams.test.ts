import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestApp, type TestApp } from './harness';
import { MS_OPTIONS, publishNewVersion, publishedTemplate, studentFixture, uuid } from './fixtures';

type State = {
  id: string;
  status: string;
  deadlineAt: string | null;
  remainingMs: number;
  pausesRemaining: number;
  questions: {
    attemptQuestionId: string;
    sectionId: string;
    question: { questionId: string; versionId: string; options: { key: string }[] };
  }[];
  answers: {
    attemptQuestionId: string;
    response: unknown;
    clientSeq: number;
    markedForReview: boolean;
  }[];
};
const SC = (k: string) => ({ type: 'SINGLE_CHOICE', optionKey: k });

describe('Exam engine', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  async function setup(
    opts: {
      questions?: number;
      template?: Partial<Parameters<typeof publishedTemplate>[2]>;
      negative?: number;
    } = {},
  ) {
    const f = await studentFixture(t);
    const qs = [];
    for (let i = 0; i < (opts.questions ?? 4); i++)
      qs.push(await t.factory.publishedQuestion(f.a.topic.id));
    const template = await publishedTemplate(t, f.a.grade.id, {
      title: 'Fractions Mock',
      sections: [
        {
          title: 'Maths',
          rules: [
            {
              chapterId: f.a.chapter.id,
              count: opts.questions ?? 4,
              marks: 4,
              negative: opts.negative ?? 1,
            },
          ],
        },
      ],
      ...opts.template,
    });
    return { ...f, qs, template };
  }
  const start = async (token: string, templateId: string, key = uuid()) =>
    (
      await t
        .call('POST', `/api/v1/exams/${templateId}/attempts`, {
          token: token,
          body: { idempotencyKey: key },
        })
        .expect(200)
    ).body as State;
  const save = (token: string, attemptId: string, answers: object[], key = uuid()) =>
    t.call('POST', `/api/v1/exam-attempts/${attemptId}/answers`, {
      token: token,
      body: { answers, idempotencyKey: key },
    });
  const submit = (token: string, attemptId: string, key = uuid()) =>
    t.call('POST', `/api/v1/exam-attempts/${attemptId}/submit`, {
      token: token,
      body: { idempotencyKey: key },
    });

  it('starts idempotently, resumes an open attempt and never exposes answer keys', async () => {
    const f = await setup();
    const key = uuid();
    const a1 = await start(f.token, f.template.id, key);
    const a2 = await start(f.token, f.template.id, key);
    const a3 = await start(f.token, f.template.id); // new key → resumes the open attempt
    expect(a2.id).toBe(a1.id);
    expect(a3.id).toBe(a1.id);
    expect(await t.prisma.examAttempt.count()).toBe(1);
    expect(a1).toMatchObject({ status: 'IN_PROGRESS', pausePolicy: 'NONE', pausesRemaining: 0 });
    expect(a1.questions).toHaveLength(4);
    expect(new Set(a1.questions.map((q) => q.question.questionId)).size).toBe(4);
    expect(a1.remainingMs).toBeGreaterThan(29 * 60_000);
    const raw = JSON.stringify(a1);
    for (const secret of [
      'answerKey',
      'correctAnswer',
      'explanation',
      'Multiply numerator',
      'Try doubling',
      '"correct"',
    ])
      expect(raw).not.toContain(secret);

    const list = await t.call('GET', '/api/v1/exams', { token: f.token }).expect(200);
    expect(list.body[0]).toMatchObject({
      id: f.template.id,
      inProgressAttemptId: a1.id,
      attemptsUsed: 1,
      totalQuestions: 4,
      totalMarks: 16,
      hasNegativeMarking: true,
    });

    // Another student can't see it.
    const other = await studentFixture(t);
    await t.call('GET', `/api/v1/exam-attempts/${a1.id}`, { token: other.token }).expect(404);
    await save(other.token, a1.id, [
      { attemptQuestionId: a1.questions[0].attemptQuestionId, response: SC('B'), clientSeq: 1 },
    ]).expect(404);
  });

  it('autosaves with last-writer-wins by clientSeq, replays duplicate batches and survives refresh', async () => {
    const f = await setup();
    const a = await start(f.token, f.template.id);
    const aq = a.questions[0].attemptQuestionId;

    const s1 = await save(f.token, a.id, [
      { attemptQuestionId: aq, response: SC('C'), clientSeq: 2 },
    ]).expect(200);
    expect(s1.body.saved).toEqual([{ attemptQuestionId: aq, clientSeq: 2, applied: true }]);
    const stale = await save(f.token, a.id, [
      { attemptQuestionId: aq, response: SC('A'), clientSeq: 1 },
    ]).expect(200);
    expect(stale.body.saved[0].applied).toBe(false);

    // Duplicate batch: identical stored response, nothing re-applied (even if the payload differs).
    const key = uuid();
    const b1 = await save(
      f.token,
      a.id,
      [{ attemptQuestionId: aq, response: SC('B'), clientSeq: 3, markedForReview: true }],
      key,
    ).expect(200);
    const b2 = await save(
      f.token,
      a.id,
      [{ attemptQuestionId: aq, response: SC('D'), clientSeq: 9 }],
      key,
    ).expect(200);
    expect(b2.body).toEqual(b1.body);

    // Simultaneous conflicting saves for the same question: highest seq wins regardless of arrival order.
    const aq2 = a.questions[1].attemptQuestionId;
    const seqs = [4, 7, 5, 6, 3];
    const results = await Promise.all(
      seqs.map((seq) =>
        save(f.token, a.id, [
          { attemptQuestionId: aq2, response: SC(['A', 'B', 'C', 'D'][seq % 4]), clientSeq: seq },
        ]),
      ),
    );
    expect(results.every((r) => r.status === 200)).toBe(true);

    // Refresh: saved answers and server-authoritative time come back.
    const state = (
      await t.call('GET', `/api/v1/exam-attempts/${a.id}`, { token: f.token }).expect(200)
    ).body as State & { serverNow: string };
    const byQ = new Map(state.answers.map((x) => [x.attemptQuestionId, x]));
    expect(byQ.get(aq)).toMatchObject({ response: SC('B'), clientSeq: 3, markedForReview: true });
    expect(byQ.get(aq2)).toMatchObject({ response: SC(['A', 'B', 'C', 'D'][7 % 4]), clientSeq: 7 });
    expect(state.remainingMs).toBeGreaterThan(0);
    expect(state.remainingMs).toBeLessThanOrEqual(30 * 60_000);
    expect(Date.parse(state.serverNow)).toBeGreaterThan(0);

    // Clearing an answer with null, type validation, and unknown questions.
    await save(f.token, a.id, [{ attemptQuestionId: aq, response: null, clientSeq: 10 }]).expect(
      200,
    );
    await save(f.token, a.id, [
      { attemptQuestionId: aq, response: { type: 'TRUE_FALSE', value: true }, clientSeq: 11 },
    ]).expect(400);
    await save(f.token, a.id, [
      { attemptQuestionId: uuid(), response: SC('A'), clientSeq: 1 },
    ]).expect(400);
    const after = (
      await t.call('GET', `/api/v1/exam-attempts/${a.id}`, { token: f.token }).expect(200)
    ).body as State;
    expect(after.answers.find((x) => x.attemptQuestionId === aq)?.response).toBeNull();
  });

  it('expires on the server: answers rejected and lazily auto-submitted with the correct score', async () => {
    const f = await setup();
    const a = await start(f.token, f.template.id);
    const [q1, q2] = a.questions;
    await save(f.token, a.id, [
      { attemptQuestionId: q1.attemptQuestionId, response: SC('B'), clientSeq: 1 },
      { attemptQuestionId: q2.attemptQuestionId, response: SC('A'), clientSeq: 1 },
    ]).expect(200);
    // Simulate the timer running out (deadline + grace already passed).
    await t.prisma.examAttempt.update({
      where: { id: a.id },
      data: { deadlineAt: new Date(Date.now() - 60_000) },
    });

    const late = await save(f.token, a.id, [
      { attemptQuestionId: a.questions[2].attemptQuestionId, response: SC('B'), clientSeq: 1 },
    ]).expect(409);
    expect(late.body.error.code).toBe('EXAM_CLOSED');
    const state = (
      await t.call('GET', `/api/v1/exam-attempts/${a.id}`, { token: f.token }).expect(200)
    ).body as State;
    expect(state).toMatchObject({ status: 'AUTO_SUBMITTED', remainingMs: 0, deadlineAt: null });
    const result = await t
      .call('GET', `/api/v1/exam-attempts/${a.id}/result`, { token: f.token })
      .expect(200);
    // 1 correct (+4), 1 wrong (−1), 2 unanswered (0) out of 16.
    expect(result.body).toMatchObject({
      status: 'AUTO_SUBMITTED',
      score: 3,
      maxScore: 16,
      percentage: 18.75,
      correct: 1,
      incorrect: 1,
      unanswered: 2,
    });
    expect(await t.prisma.examResult.count()).toBe(1);
  });

  it('the exam-sweep cron finalises overdue attempts nobody touches', async () => {
    const f = await setup();
    const a = await start(f.token, f.template.id);
    await t.prisma.examAttempt.update({
      where: { id: a.id },
      data: { deadlineAt: new Date(Date.now() - 60_000) },
    });
    expect(await t.c.examFinalizer.sweep()).toBe(1);
    expect((await t.prisma.examAttempt.findUniqueOrThrow({ where: { id: a.id } })).status).toBe(
      'AUTO_SUBMITTED',
    );
    expect(await t.c.examFinalizer.sweep()).toBe(0);
  });

  it('pauses and resumes only under ALLOW_PAUSE; paused time does not elapse', async () => {
    const f = await setup({ template: { pausePolicy: 'ALLOW_PAUSE', maxPauses: 1 } });
    const a = await start(f.token, f.template.id);
    expect(a.pausesRemaining).toBe(1);
    const paused = (
      await t.call('POST', `/api/v1/exam-attempts/${a.id}/pause`, { token: f.token }).expect(200)
    ).body as State;
    expect(paused).toMatchObject({ status: 'PAUSED', deadlineAt: null, pausesRemaining: 0 });
    const frozen = paused.remainingMs;
    expect(frozen).toBeGreaterThan(29 * 60_000);
    const rejected = await save(f.token, a.id, [
      { attemptQuestionId: a.questions[0].attemptQuestionId, response: SC('B'), clientSeq: 1 },
    ]).expect(409);
    expect(rejected.body.error.code).toBe('EXAM_CLOSED');

    // A long break: the stored deadline is long past but a paused attempt never expires.
    await t.prisma.examAttempt.update({
      where: { id: a.id },
      data: { deadlineAt: new Date(Date.now() - 3_600_000) },
    });
    const still = (
      await t.call('GET', `/api/v1/exam-attempts/${a.id}`, { token: f.token }).expect(200)
    ).body as State;
    expect(still).toMatchObject({ status: 'PAUSED', remainingMs: frozen });

    const resumed = (
      await t.call('POST', `/api/v1/exam-attempts/${a.id}/resume`, { token: f.token }).expect(200)
    ).body as State;
    expect(resumed.status).toBe('IN_PROGRESS');
    expect(Math.abs(Date.parse(resumed.deadlineAt as string) - (Date.now() + frozen))).toBeLessThan(
      5_000,
    );
    await save(f.token, a.id, [
      { attemptQuestionId: a.questions[0].attemptQuestionId, response: SC('B'), clientSeq: 1 },
    ]).expect(200);
    await t.call('POST', `/api/v1/exam-attempts/${a.id}/pause`, { token: f.token }).expect(409); // no pauses left

    const g = await setup();
    const b = await start(g.token, g.template.id);
    await t.call('POST', `/api/v1/exam-attempts/${b.id}/pause`, { token: g.token }).expect(409);
  });

  it('scores duplicate and concurrent submissions exactly once', async () => {
    const f = await setup();
    const a = await start(f.token, f.template.id);
    await save(f.token, a.id, [
      { attemptQuestionId: a.questions[0].attemptQuestionId, response: SC('B'), clientSeq: 1 },
    ]).expect(200);
    const before = await t
      .call('GET', `/api/v1/exam-attempts/${a.id}/result`, { token: f.token })
      .expect(409);
    expect(before.body.error.code).toBe('CONFLICT');

    const key = uuid();
    const responses = await Promise.all([
      submit(f.token, a.id, key),
      submit(f.token, a.id, key),
      submit(f.token, a.id),
      submit(f.token, a.id),
    ]);
    expect(responses.map((r) => r.status)).toEqual([200, 200, 200, 200]);
    expect(new Set(responses.map((r) => r.body.submittedAt)).size).toBe(1);
    expect(responses[0].body).toMatchObject({ attemptId: a.id, status: 'SUBMITTED' });
    const replay = await submit(f.token, a.id, key).expect(200);
    expect(replay.body).toEqual(responses[0].body);

    expect(await t.prisma.examResult.count()).toBe(1);
    expect(await t.prisma.xPTransaction.count({ where: { sourceType: 'EXAM' } })).toBe(1);
    expect(await t.prisma.learningActivity.count({ where: { type: 'EXAM_SUBMITTED' } })).toBe(1);
    const notes = await t.prisma.notification.findMany({ where: { type: 'EXAM_COMPLETED' } });
    expect(notes).toHaveLength(1);
    expect(notes[0].body).toMatch(/scored 4\/16 \(25%\)/);
    const progress = await t.prisma.studentProgress.findFirstOrThrow({
      where: { studentId: f.student.id },
    });
    expect(progress.examsCompleted).toBe(1);
    // Answers after submission are rejected.
    const closed = await save(f.token, a.id, [
      { attemptQuestionId: a.questions[1].attemptQuestionId, response: SC('B'), clientSeq: 1 },
    ]).expect(409);
    expect(closed.body.error.code).toBe('EXAM_CLOSED');
  });

  it('scores negative marking, partial credit and mixed types from the pinned answer keys', async () => {
    const f = await studentFixture(t);
    const sc = [];
    for (let i = 0; i < 3; i++)
      sc.push(
        (await t.factory.publishedQuestion(f.a.topic.id, { type: 'SINGLE_CHOICE' })).question,
      );
    const ms = (
      await t.factory.publishedQuestion(f.a.topic2.id, {
        type: 'MULTIPLE_SELECT',
        options: MS_OPTIONS,
        answerKey: { type: 'MULTIPLE_SELECT', correct: ['A', 'C'], partialCredit: true },
      })
    ).question;
    const numeric = (
      await t.factory.publishedQuestion(f.a.topic2.id, {
        type: 'NUMERIC',
        answerKey: { type: 'NUMERIC', value: 0.5, tolerance: 0 },
      })
    ).question;
    const template = await publishedTemplate(t, f.a.grade.id, {
      sections: [
        {
          title: 'Single choice',
          rules: [
            {
              topicId: f.a.topic.id,
              questionType: 'SINGLE_CHOICE',
              count: 3,
              marks: 4,
              negative: 1,
            },
          ],
        },
        { title: 'Multi', rules: [{ questionId: ms.id, count: 1, marks: 2, negative: 0.5 }] },
        {
          title: 'Numeric',
          rules: [
            { topicId: f.a.topic2.id, questionType: 'NUMERIC', count: 1, marks: 3, negative: 1 },
          ],
        },
      ],
    });
    const a = await start(f.token, template.id);
    const byQuestion = new Map(
      a.questions.map((q) => [q.question.questionId, q.attemptQuestionId]),
    );
    await save(f.token, a.id, [
      { attemptQuestionId: byQuestion.get(sc[0].id), response: SC('B'), clientSeq: 1 }, // +4
      { attemptQuestionId: byQuestion.get(sc[1].id), response: SC('D'), clientSeq: 1 }, // −1
      // sc[2] unanswered → 0
      {
        attemptQuestionId: byQuestion.get(ms.id),
        response: { type: 'MULTIPLE_SELECT', optionKeys: ['A'] },
        clientSeq: 1,
      }, // partial: +1, no negative
      {
        attemptQuestionId: byQuestion.get(numeric.id),
        response: { type: 'NUMERIC', value: '1/2' },
        clientSeq: 1,
      }, // +3
    ]).expect(200);
    await submit(f.token, a.id).expect(200);
    const r = (
      await t.call('GET', `/api/v1/exam-attempts/${a.id}/result`, { token: f.token }).expect(200)
    ).body;
    expect(r).toMatchObject({
      score: 7,
      maxScore: 17,
      percentage: 41.18,
      correct: 2,
      incorrect: 2,
      unanswered: 1,
    });
    expect(r.sections.map((s: { title: string; score: number }) => [s.title, s.score])).toEqual([
      ['Single choice', 3],
      ['Multi', 1],
      ['Numeric', 3],
    ]);
    const marks = new Map(
      r.questions.map((q: { question: { questionId: string }; marksAwarded: number }) => [
        q.question.questionId,
        q.marksAwarded,
      ]),
    );
    expect([
      marks.get(sc[0].id),
      marks.get(sc[1].id),
      marks.get(sc[2].id),
      marks.get(ms.id),
      marks.get(numeric.id),
    ]).toEqual([4, -1, 0, 1, 3]);
    const msReveal = r.questions.find(
      (q: { question: { questionId: string } }) => q.question.questionId === ms.id,
    ).reveal;
    expect(msReveal).toMatchObject({
      isCorrect: false,
      scoreFraction: 0.5,
      correctAnswer: { correct: ['A', 'C'] },
    });
    expect(r.topics).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ topicId: f.a.topic.id, correct: 1, total: 3 }),
        expect.objectContaining({ topicId: f.a.topic2.id, correct: 1, total: 2 }),
      ]),
    );
    expect(r.recommendations.length).toBeGreaterThan(0);
    expect(r.isPersonalBest).toBe(false);
    // Persisted per-answer scoring.
    const stored = await t.prisma.examAnswer.findMany({ where: { attemptId: a.id } });
    expect(stored.map((x) => Number(x.marksAwarded)).sort((x, y) => x - y)).toEqual([-1, 1, 3, 4]);
    // Parent sees the same result through the analytics route; another parent does not.
    await t
      .call('GET', `/api/v1/students/${f.student.id}/exam-attempts/${a.id}/result`, {
        token: f.parent.token,
      })
      .expect(200);
    const stranger = await t.factory.parent();
    await t
      .call('GET', `/api/v1/students/${f.student.id}/exam-attempts/${a.id}/result`, {
        token: stranger.token,
      })
      .expect(404);
    const parentList = await t
      .call('GET', `/api/v1/students/${f.student.id}/exam-attempts`, { token: f.parent.token })
      .expect(200);
    expect(parentList.body[0]).toMatchObject({
      id: a.id,
      percentage: 41.18,
      score: 7,
      maxScore: 17,
    });
  });

  it('keeps the pinned question version even after the question is republished', async () => {
    const f = await setup({ questions: 1 });
    const a = await start(f.token, f.template.id);
    const pinned = a.questions[0].question;
    expect(pinned.versionId).toBe(f.qs[0].version.id);
    // Editors change the correct answer from B to C and republish.
    const v2 = await publishNewVersion(
      t,
      pinned.questionId,
      { type: 'SINGLE_CHOICE', correct: 'C' },
      'A brand new stem',
    );
    const state = (
      await t.call('GET', `/api/v1/exam-attempts/${a.id}`, { token: f.token }).expect(200)
    ).body as State;
    expect(state.questions[0].question.versionId).toBe(f.qs[0].version.id);
    expect(JSON.stringify(state)).not.toContain('A brand new stem');
    await save(f.token, a.id, [
      { attemptQuestionId: a.questions[0].attemptQuestionId, response: SC('B'), clientSeq: 1 },
    ]).expect(200);
    await submit(f.token, a.id).expect(200);
    const r = (
      await t.call('GET', `/api/v1/exam-attempts/${a.id}/result`, { token: f.token }).expect(200)
    ).body;
    expect(r).toMatchObject({ score: 4, correct: 1 });
    expect(r.questions[0].reveal.correctAnswer).toEqual({ type: 'SINGLE_CHOICE', correct: 'B' });
    // A new attempt uses the new version.
    const b = await start(f.token, f.template.id);
    expect(b.questions[0].question.versionId).toBe(v2.id);
  });

  it('enforces maxAttempts, the free-tier monthly mock limit, and reports insufficient pools', async () => {
    const f = await setup({ template: { isFree: false, maxAttempts: 1 } });
    const a = await start(f.token, f.template.id);
    await submit(f.token, a.id).expect(200);
    await t
      .call('POST', `/api/v1/exams/${f.template.id}/attempts`, {
        token: f.token,
        body: { idempotencyKey: uuid() },
      })
      .expect(409);

    const paid2 = await publishedTemplate(t, f.a.grade.id, {
      title: 'Paid 2',
      isFree: false,
      sections: [{ rules: [{ chapterId: f.a.chapter.id, count: 2 }] }],
    });
    const list = await t.call('GET', '/api/v1/exams', { token: f.token }).expect(200);
    expect(list.body.find((e: { id: string }) => e.id === paid2.id).accessible).toBe(false);
    const blocked = await t
      .call('POST', `/api/v1/exams/${paid2.id}/attempts`, {
        token: f.token,
        body: { idempotencyKey: uuid() },
      })
      .expect(402);
    expect(blocked.body.error.code).toBe('ENTITLEMENT_REQUIRED');
    await t.prisma.entitlement.create({
      data: { userId: f.parent.user.id, featureKey: 'exams.mock', source: 'ADMIN' },
    });
    await start(f.token, paid2.id);

    const big = await publishedTemplate(t, f.a.grade.id, {
      title: 'Too big',
      sections: [{ rules: [{ chapterId: f.a.chapter.id, count: 50 }] }],
    });
    const short = await t
      .call('POST', `/api/v1/exams/${big.id}/attempts`, {
        token: f.token,
        body: { idempotencyKey: uuid() },
      })
      .expect(409);
    expect(short.body.error.details.shortages[0]).toMatchObject({ requested: 50, available: 4 });
  });

  it('shuffles option order per attempt when configured and keeps it stable', async () => {
    const f = await setup({
      questions: 4,
      template: { shuffleOptions: true, shuffleQuestions: true },
    });
    const a = await start(f.token, f.template.id);
    const rows = await t.prisma.examAttemptQuestion.findMany({ where: { attemptId: a.id } });
    for (const r of rows) expect([...r.optionOrder].sort()).toEqual(['A', 'B', 'C', 'D']);
    for (const q of a.questions) {
      const row = rows.find((r) => r.id === q.attemptQuestionId)!;
      expect(q.question.options.map((o) => o.key)).toEqual(row.optionOrder);
    }
    const again = (
      await t.call('GET', `/api/v1/exam-attempts/${a.id}`, { token: f.token }).expect(200)
    ).body as State;
    expect(again.questions.map((q) => q.question.options.map((o) => o.key))).toEqual(
      a.questions.map((q) => q.question.options.map((o) => o.key)),
    );
  });
});
