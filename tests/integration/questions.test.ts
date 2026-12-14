import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';

describe('Question bank: versioning + workflow (Workstream A)', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  const content = (topicId: string, stem = 'What is $7 \\times 8$?') => ({
    type: 'SINGLE_CHOICE',
    topicId,
    difficulty: 'EASY',
    stem,
    options: [
      { key: 'A', label: '54' },
      { key: 'B', label: '56' },
      { key: 'C', label: '58' },
      { key: 'D', label: '64' },
    ],
    answerKey: { type: 'SINGLE_CHOICE', correct: 'B' },
    explanation: '$7 \\times 8 = 56$.',
    hint: 'Count up in sevens.',
    tags: ['Multiplication', 'tables'],
  });

  async function setup() {
    const a = await t.factory.academics();
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const reviewer = await t.factory.staff([RoleCode.CONTENT_REVIEWER]);
    const parent = await t.factory.parent();
    return { a, manager, reviewer, parent };
  }

  it('create → submit → approve → publish with permissions, rejection comments and audit trail', async () => {
    const { a, manager, reviewer, parent } = await setup();
    await t
      .call('POST', '/api/v1/admin/questions', { token: parent.token, body: content(a.topic.id) })
      .expect(403);
    await t
      .call('POST', '/api/v1/admin/questions', { token: reviewer.token, body: content(a.topic.id) })
      .expect(403);

    const created = await t
      .call('POST', '/api/v1/admin/questions', { token: manager.token, body: content(a.topic.id) })
      .expect(201);
    const id = created.body.id as string;
    expect(created.body).toMatchObject({
      status: 'DRAFT',
      currentVersion: 1,
      publishedVersion: null,
      source: 'ORIGINAL',
      tags: ['multiplication', 'tables'],
      chapter: { id: a.chapter.id },
      subject: { id: a.subject.id },
      grade: { id: a.grade.id, level: 5 },
      allowedTransitions: ['PENDING_REVIEW', 'ARCHIVED'],
    });
    expect(created.body.current.answerKey).toEqual({ type: 'SINGLE_CHOICE', correct: 'B' });
    const row = await t.prisma.question.findUniqueOrThrow({ where: { id } });
    expect(row.contentHash).toMatch(/^[0-9a-f]{64}$/);

    // Invalid answer key consistency is rejected.
    await t
      .call('POST', '/api/v1/admin/questions', {
        token: manager.token,
        body: { ...content(a.topic.id), answerKey: { type: 'SINGLE_CHOICE', correct: 'F' } },
      })
      .expect(400);

    const tr = (token: string, to: string, comment?: string) =>
      t.call('POST', `/api/v1/admin/questions/${id}/transition`, {
        token: token,
        body: { to, comment },
      });

    await tr(manager.token, 'APPROVED').expect(409); // DRAFT → APPROVED is not a valid move
    await tr(manager.token, 'PENDING_REVIEW').expect(201);
    await tr(manager.token, 'APPROVED').expect(403); // managers cannot approve
    const rej = await tr(reviewer.token, 'REJECTED');
    expect(rej.status).toBe(400); // rejection needs a comment
    await tr(reviewer.token, 'REJECTED', 'Distractor C is too close').expect(201);
    await tr(manager.token, 'DRAFT').expect(201);
    await tr(manager.token, 'PENDING_REVIEW').expect(201);
    await tr(reviewer.token, 'APPROVED').expect(201);
    const published = await tr(reviewer.token, 'PUBLISHED').expect(201);
    expect(published.body).toMatchObject({
      status: 'PUBLISHED',
      publishedVersion: 1,
      allowedTransitions: ['ARCHIVED'],
    });

    const q = await t.prisma.question.findUniqueOrThrow({ where: { id } });
    expect(q.publishedVersionId).not.toBeNull();
    expect(q.archivedAt).toBeNull();

    const reviews = await t
      .call('GET', `/api/v1/admin/questions/${id}/reviews`, { token: reviewer.token })
      .expect(200);
    expect(reviews.body.map((r: { toStatus: string }) => r.toStatus)).toEqual([
      'PUBLISHED',
      'APPROVED',
      'PENDING_REVIEW',
      'DRAFT',
      'REJECTED',
      'PENDING_REVIEW',
    ]);
    expect(reviews.body.find((r: { toStatus: string }) => r.toStatus === 'REJECTED').comment).toBe(
      'Distractor C is too close',
    );
    expect(
      await t.prisma.auditLog.count({ where: { entityId: id, action: 'content.published' } }),
    ).toBe(1);

    // Preview exposes the student DTO, reveal and hint (admin only).
    const preview = await t
      .call('GET', `/api/v1/admin/questions/${id}/preview`, { token: manager.token })
      .expect(200);
    expect(preview.body.question).not.toHaveProperty('answerKey');
    expect(preview.body.question.hasHint).toBe(true);
    expect(preview.body.reveal.correctAnswer).toEqual({ type: 'SINGLE_CHOICE', correct: 'B' });
    expect(preview.body.hint).toBe('Count up in sevens.');
  });

  it('editing a published question creates a new draft version; the published version is immutable', async () => {
    const { a, manager, reviewer } = await setup();
    const { question, version: v1 } = await t.factory.publishedQuestion(a.topic.id);
    const before = await t.prisma.questionVersion.findUniqueOrThrow({
      where: { id: v1.id },
      include: { options: true },
    });

    const upd = await t
      .call('PUT', `/api/v1/admin/questions/${question.id}`, {
        token: manager.token,
        body: { ...content(a.topic.id, 'What is $6 \\times 9$?'), changeNote: 'New numbers' },
      })
      .expect(200);
    expect(upd.body).toMatchObject({ status: 'DRAFT', currentVersion: 2, publishedVersion: 1 });
    expect(upd.body.current.stem).toBe('What is $6 \\times 9$?');

    const after = await t.prisma.questionVersion.findUniqueOrThrow({
      where: { id: v1.id },
      include: { options: true },
    });
    expect(after.stem).toBe(before.stem);
    expect(after.status).toBe('PUBLISHED');
    expect(after.options.map((o) => o.label)).toEqual(before.options.map((o) => o.label));
    let q = await t.prisma.question.findUniqueOrThrow({ where: { id: question.id } });
    expect(q.publishedVersionId).toBe(v1.id); // still live for students

    // Editing the unpublished draft again updates version 2 in place.
    await t
      .call('PUT', `/api/v1/admin/questions/${question.id}`, {
        token: manager.token,
        body: content(a.topic.id, 'What is $6 \\times 7$?'),
      })
      .expect(200);
    expect(await t.prisma.questionVersion.count({ where: { questionId: question.id } })).toBe(2);

    for (const [token, to] of [
      [manager.token, 'PENDING_REVIEW'],
      [reviewer.token, 'APPROVED'],
      [reviewer.token, 'PUBLISHED'],
    ] as const)
      await t
        .call('POST', `/api/v1/admin/questions/${question.id}/transition`, {
          token: token,
          body: { to },
        })
        .expect(201);

    q = await t.prisma.question.findUniqueOrThrow({ where: { id: question.id } });
    const v2 = await t.prisma.questionVersion.findUniqueOrThrow({
      where: { questionId_version: { questionId: question.id, version: 2 } },
    });
    expect(q.publishedVersionId).toBe(v2.id);
    expect(v2.stem).toBe('What is $6 \\times 7$?');

    const versions = await t
      .call('GET', `/api/v1/admin/questions/${question.id}/versions`, { token: manager.token })
      .expect(200);
    expect(versions.body.map((v: { version: number }) => v.version)).toEqual([2, 1]);

    // Archive takes it out of circulation; restoring opens a fresh draft version.
    await t
      .call('POST', `/api/v1/admin/questions/${question.id}/transition`, {
        token: reviewer.token,
        body: { to: 'ARCHIVED' },
      })
      .expect(201);
    q = await t.prisma.question.findUniqueOrThrow({ where: { id: question.id } });
    expect(q.archivedAt).not.toBeNull();
    await t
      .call('PUT', `/api/v1/admin/questions/${question.id}`, {
        token: manager.token,
        body: content(a.topic.id),
      })
      .expect(409);
    const restored = await t
      .call('POST', `/api/v1/admin/questions/${question.id}/transition`, {
        token: manager.token,
        body: { to: 'DRAFT' },
      })
      .expect(201);
    expect(restored.body).toMatchObject({
      status: 'DRAFT',
      currentVersion: 3,
      publishedVersion: 2,
    });
    q = await t.prisma.question.findUniqueOrThrow({ where: { id: question.id } });
    expect(q.archivedAt).toBeNull();
  });

  it('a version referenced by attempts is never modified in place', async () => {
    const { a, manager } = await setup();
    const created = await t
      .call('POST', '/api/v1/admin/questions', { token: manager.token, body: content(a.topic.id) })
      .expect(201);
    const id = created.body.id as string;
    const parent = await t.factory.parent();
    const { student } = await t.factory.student(parent.user.parentProfile!.id, parent.user.id, a);
    await t.prisma.questionAttempt.create({
      data: {
        studentId: student.id,
        questionId: id,
        questionVersionId: created.body.current.id,
        topicId: a.topic.id,
        response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
        isCorrect: true,
        scoreFraction: 1,
        timeTakenMs: 1000,
        idempotencyKey: '0190a0a0-0000-7000-8000-000000000001',
      },
    });
    const upd = await t
      .call('PUT', `/api/v1/admin/questions/${id}`, {
        token: manager.token,
        body: content(a.topic.id, 'Changed stem'),
      })
      .expect(200);
    expect(upd.body.currentVersion).toBe(2);
    const v1 = await t.prisma.questionVersion.findUniqueOrThrow({
      where: { id: created.body.current.id },
    });
    expect(v1.stem).toBe('What is $7 \\times 8$?');
  });

  it('lists with filters, search and validates references', async () => {
    const { a, manager } = await setup();
    await t.factory.publishedQuestion(a.topic.id, { difficulty: 'HARD' });
    await t.factory.publishedQuestion(a.topic2.id);
    await t
      .call('POST', '/api/v1/admin/questions', {
        token: manager.token,
        body: content(a.topic.id, 'Unique stem about owls'),
      })
      .expect(201);

    const all = await t
      .call('GET', '/api/v1/admin/questions', { token: manager.token })
      .expect(200);
    expect(all.body.total).toBe(3);
    const byTopic = await t
      .call('GET', '/api/v1/admin/questions', {
        query: { topicId: a.topic2.id },
        token: manager.token,
      })
      .expect(200);
    expect(byTopic.body.total).toBe(1);
    const bySubject = await t
      .call('GET', '/api/v1/admin/questions', {
        query: { subjectId: a.subject.id, gradeId: a.grade.id, difficulty: 'HARD' },
        token: manager.token,
      })
      .expect(200);
    expect(bySubject.body.total).toBe(1);
    const search = await t
      .call('GET', '/api/v1/admin/questions', { query: { q: 'owls' }, token: manager.token })
      .expect(200);
    expect(search.body.items.map((i: { stemPreview: string }) => i.stemPreview)).toEqual([
      'Unique stem about owls',
    ]);
    const drafts = await t
      .call('GET', '/api/v1/admin/questions', { query: { status: 'DRAFT' }, token: manager.token })
      .expect(200);
    expect(drafts.body.total).toBe(1);

    const otherTopic = await t.prisma.topic.create({
      data: { chapterId: a.chapter.id, title: 'Other', slug: 'other' },
    });
    const concept = await t.prisma.concept.create({
      data: { topicId: otherTopic.id, title: 'Elsewhere' },
    });
    await t
      .call('POST', '/api/v1/admin/questions', {
        token: manager.token,
        body: { ...content(a.topic.id), conceptId: concept.id },
      })
      .expect(400);
    await t
      .call('POST', '/api/v1/admin/questions', {
        token: manager.token,
        body: { ...content(a.topic.id), examinationIds: ['0190a0a0-0000-7000-8000-00000000abcd'] },
      })
      .expect(400);
    await t
      .call('GET', '/api/v1/admin/questions/0190a0a0-0000-7000-8000-00000000abcd', {
        token: manager.token,
      })
      .expect(404);
  });
});
