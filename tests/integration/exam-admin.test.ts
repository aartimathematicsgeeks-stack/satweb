import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';
import { studentFixture, uuid } from './fixtures';

describe('Admin exam templates', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  it('authors, previews, publishes and edits templates without disturbing running attempts', async () => {
    const f = await studentFixture(t);
    for (const d of ['EASY', 'EASY', 'MEDIUM', 'HARD'] as const)
      await t.factory.publishedQuestion(f.a.topic.id, { difficulty: d });
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const reviewer = await t.factory.staff([RoleCode.CONTENT_REVIEWER]);
    const base = '/api/v1/admin/exam-templates';

    await t.call('GET', base, { token: f.parent.token }).expect(403);
    await t.call('GET', base, { token: f.token }).expect(403);
    const body = {
      title: 'Fractions Olympiad Mock',
      gradeId: f.a.grade.id,
      durationMinutes: 20,
      isFree: true,
      shuffleQuestions: false,
    };
    await t.call('POST', base, { token: reviewer.token, body: body }).expect(403);

    const created = await t.call('POST', base, { token: manager.token, body: body }).expect(201);
    const id = created.body.id;
    expect(created.body).toMatchObject({
      status: 'DRAFT',
      version: 1,
      durationMinutes: 20,
      totalQuestions: 0,
      allowedTransitions: ['PENDING_REVIEW', 'ARCHIVED'],
    });

    // Structure validation: chapter from another grade is rejected.
    const other = await t.factory.academics({ gradeLevel: 3 });
    await t
      .call('PUT', `${base}/${id}/structure`, {
        token: manager.token,
        body: {
          sections: [
            { title: 'S', rules: [{ chapterId: other.chapter.id, count: 1, marksPerQuestion: 1 }] },
          ],
        },
      })
      .expect(400);

    const tooBig = {
      sections: [
        {
          title: 'Maths',
          subjectId: f.a.subject.id,
          rules: [
            {
              chapterId: f.a.chapter.id,
              count: 10,
              marksPerQuestion: 4,
              negativeMarksPerQuestion: 1,
            },
          ],
        },
      ],
    };
    await t
      .call('PUT', `${base}/${id}/structure`, { token: manager.token, body: tooBig })
      .expect(200);
    const preview = await t
      .call('GET', `${base}/${id}/preview`, { token: reviewer.token })
      .expect(200);
    expect(preview.body).toMatchObject({
      isValid: false,
      totalQuestions: 10,
      totalMarks: 40,
      difficultyDistribution: { EASY: 2, MEDIUM: 1, HARD: 1, CHALLENGE: 0 },
    });
    expect(preview.body.sections[0].rules[0]).toMatchObject({
      requested: 10,
      available: 4,
      ok: false,
    });

    await t
      .call('POST', `${base}/${id}/transition`, {
        token: manager.token,
        body: { to: 'PENDING_REVIEW' },
      })
      .expect(200);
    await t
      .call('POST', `${base}/${id}/transition`, { token: reviewer.token, body: { to: 'APPROVED' } })
      .expect(200);
    const refused = await t
      .call('POST', `${base}/${id}/transition`, {
        token: reviewer.token,
        body: { to: 'PUBLISHED' },
      })
      .expect(409);
    expect(refused.body.error.details.preview.isValid).toBe(false);

    // Fix the structure (editing sends it back to DRAFT) and go through review again.
    const ok = {
      sections: [
        {
          title: 'Maths',
          subjectId: f.a.subject.id,
          rules: [
            {
              chapterId: f.a.chapter.id,
              difficulty: 'EASY',
              count: 2,
              marksPerQuestion: 3,
              negativeMarksPerQuestion: 1,
            },
            { topicId: f.a.topic.id, count: 2, marksPerQuestion: 4, negativeMarksPerQuestion: 1 },
          ],
        },
      ],
    };
    const edited = await t
      .call('PUT', `${base}/${id}/structure`, { token: manager.token, body: ok })
      .expect(200);
    expect(edited.body.status).toBe('DRAFT');
    expect(
      (await t.call('GET', `${base}/${id}/preview`, { token: manager.token }).expect(200)).body
        .isValid,
    ).toBe(true);
    await t
      .call('POST', `${base}/${id}/transition`, {
        token: manager.token,
        body: { to: 'PENDING_REVIEW' },
      })
      .expect(200);
    await t
      .call('POST', `${base}/${id}/transition`, { token: reviewer.token, body: { to: 'APPROVED' } })
      .expect(200);
    const published = await t
      .call('POST', `${base}/${id}/transition`, {
        token: reviewer.token,
        body: { to: 'PUBLISHED' },
      })
      .expect(200);
    expect(published.body).toMatchObject({
      status: 'PUBLISHED',
      version: 2,
      totalQuestions: 4,
      totalMarks: 14,
    });
    expect(await t.prisma.contentReview.count({ where: { entityId: id } })).toBeGreaterThanOrEqual(
      6,
    );

    // Student starts an attempt on the published template.
    const exams = await t.call('GET', '/api/v1/exams', { token: f.token }).expect(200);
    expect(exams.body.map((e: { id: string }) => e.id)).toEqual([id]);
    const attempt = await t
      .call('POST', `/api/v1/exams/${id}/attempts`, {
        token: f.token,
        body: { idempotencyKey: uuid() },
      })
      .expect(200);
    const easy = attempt.body.questions
      .slice(0, 2)
      .map((q: { question: { difficulty: string } }) => q.question.difficulty);
    expect(easy).toEqual(['EASY', 'EASY']);

    // Editing the published template takes it offline for NEW attempts only.
    const patched = await t
      .call('PATCH', `${base}/${id}`, {
        token: manager.token,
        body: { title: 'Renamed', durationMinutes: 5 },
      })
      .expect(200);
    expect(patched.body).toMatchObject({ status: 'DRAFT', title: 'Renamed', durationMinutes: 5 });
    expect((await t.call('GET', '/api/v1/exams', { token: f.token }).expect(200)).body).toEqual([]);
    const running = await t
      .call('GET', `/api/v1/exam-attempts/${attempt.body.id}`, { token: f.token })
      .expect(200);
    expect(running.body).toMatchObject({ title: 'Fractions Olympiad Mock', status: 'IN_PROGRESS' });
    expect(running.body.questions).toHaveLength(4);
    expect(running.body.remainingMs).toBeGreaterThan(19 * 60_000);
    await t
      .call('POST', `/api/v1/exam-attempts/${attempt.body.id}/submit`, {
        token: f.token,
        body: { idempotencyKey: uuid() },
      })
      .expect(200);

    await t.call('DELETE', `${base}/${id}`, { token: manager.token }).expect(409);
    const draft = await t
      .call('POST', base, { token: manager.token, body: { ...body, title: 'Scratch' } })
      .expect(201);
    await t.call('DELETE', `${base}/${draft.body.id}`, { token: manager.token }).expect(204);
    const list = await t.call('GET', `${base}?status=DRAFT`, { token: reviewer.token }).expect(200);
    expect(list.body).toMatchObject({ total: 1, items: [{ id, title: 'Renamed' }] });
  });
});
