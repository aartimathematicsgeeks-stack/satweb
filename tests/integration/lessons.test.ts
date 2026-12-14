import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import type { AdminLessonDetail, LessonDetailDto } from '@/shared/types';
import { randomUUID } from 'node:crypto';
import { createTestApp, type TestApp } from './harness';

describe('Lessons (admin authoring + workflow)', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  async function setup() {
    const a = await t.factory.academics();
    const editor = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const reviewer = await t.factory.staff([RoleCode.CONTENT_REVIEWER]);
    const { question } = await t.factory.publishedQuestion(a.topic.id);
    const sections = [
      {
        kind: 'INTRODUCTION',
        title: 'What is a fraction?',
        blocks: [
          { type: 'heading', text: 'Parts of a whole' },
          {
            type: 'paragraph',
            text: 'A fraction like $\\frac{1}{2}$ names equal parts of a whole.',
          },
          { type: 'image', url: 'https://example.com/pizza.png', alt: 'A pizza cut in half' },
        ],
      },
      {
        kind: 'OBJECTIVES',
        title: 'You will learn',
        blocks: [{ type: 'list', ordered: false, items: ['Read fractions', 'Compare fractions'] }],
      },
      {
        kind: 'CONCEPT',
        title: 'Equivalent fractions',
        blocks: [
          { type: 'math', latex: '\\frac{1}{2} = \\frac{2}{4}' },
          { type: 'callout', variant: 'tip', text: 'Multiply top and bottom by the same number.' },
          {
            type: 'table',
            headers: ['Fraction', 'Equal to'],
            rows: [
              ['1/2', '2/4'],
              ['1/3', '2/6'],
            ],
          },
          { type: 'divider' },
        ],
      },
      {
        kind: 'WORKED_EXAMPLE',
        title: 'Try one together',
        blocks: [
          {
            type: 'example',
            title: 'Find the missing number',
            problem: '$\\frac{1}{4} = \\frac{?}{8}$',
            steps: ['4 × 2 = 8', '1 × 2 = 2'],
            answer: '2',
          },
          {
            type: 'reveal',
            prompt: 'Is $\\frac{2}{8}$ the same as $\\frac{1}{4}$?',
            reveal: 'Yes!',
          },
        ],
      },
      {
        kind: 'KNOWLEDGE_CHECK',
        title: 'Check yourself',
        blocks: [{ type: 'question', questionId: question.id }],
      },
    ];
    const created = await t
      .call('POST', '/api/v1/admin/lessons', {
        token: editor.token,
        body: {
          chapterId: a.chapter.id,
          topicId: a.topic.id,
          title: 'Equivalent fractions',
          summary: 'Same amount, different names.',
          objectives: ['Spot equal fractions'],
          estimatedMinutes: 12,
        },
      })
      .expect(201);
    return {
      a,
      editor,
      reviewer,
      question,
      sections,
      lessonId: (created.body as AdminLessonDetail).id,
    };
  }

  const transition = (token: string, id: string, to: string, comment?: string) =>
    t.call('POST', `/api/v1/admin/lessons/${id}/transition`, {
      token: token,
      body: { to, comment },
    });

  it('creates, edits sections, runs the full workflow and writes the published snapshot', async () => {
    const { editor, reviewer, sections, lessonId, a } = await setup();

    const put = await t
      .call('PUT', `/api/v1/admin/lessons/${lessonId}/sections`, {
        token: editor.token,
        body: { sections },
      })
      .expect(200);
    const detail = put.body as AdminLessonDetail;
    expect(detail).toMatchObject({
      status: 'DRAFT',
      sectionCount: 5,
      isLive: false,
      version: 1,
      chapterId: a.chapter.id,
    });
    expect(detail.sections.map((s) => s.order)).toEqual([0, 1, 2, 3, 4]);
    expect(detail.allowedTransitions).toEqual(
      expect.arrayContaining(['PENDING_REVIEW', 'ARCHIVED']),
    );

    await transition(editor.token, lessonId, 'PENDING_REVIEW').expect(201);
    // Manager cannot approve; reviewer can. Rejection needs a comment.
    await transition(editor.token, lessonId, 'APPROVED').expect(403);
    const rej = await transition(reviewer.token, lessonId, 'REJECTED');
    expect(rej.status).toBe(400);
    await transition(reviewer.token, lessonId, 'APPROVED').expect(201);
    await transition(editor.token, lessonId, 'PUBLISHED').expect(403);
    const pub = await transition(reviewer.token, lessonId, 'PUBLISHED').expect(201);
    expect(pub.body).toMatchObject({ status: 'PUBLISHED', isLive: true, version: 1 });

    const row = await t.prisma.lesson.findUniqueOrThrow({ where: { id: lessonId } });
    expect(row.publishedAt).toBeTruthy();
    const snap = row.publishedSnapshot as Record<string, unknown>;
    expect(Object.keys(snap).sort()).toEqual([
      'estimatedMinutes',
      'objectives',
      'sections',
      'summary',
      'title',
    ]);
    expect(snap).toMatchObject({
      title: 'Equivalent fractions',
      summary: 'Same amount, different names.',
      objectives: ['Spot equal fractions'],
      estimatedMinutes: 12,
    });
    const snapSections = snap.sections as Record<string, unknown>[];
    expect(snapSections).toHaveLength(5);
    expect(Object.keys(snapSections[0]!).sort()).toEqual([
      'blocks',
      'id',
      'kind',
      'order',
      'title',
    ]);
    expect(snapSections[0]).toMatchObject({
      id: detail.sections[0]!.id,
      kind: 'INTRODUCTION',
      order: 0,
    });
    expect(snapSections[4]!.blocks).toEqual(sections[4]!.blocks);

    const reviews = await t
      .call('GET', `/api/v1/admin/lessons/${lessonId}/reviews`, { token: editor.token })
      .expect(200);
    expect(reviews.body.map((r: { toStatus: string }) => r.toStatus)).toEqual([
      'PUBLISHED',
      'APPROVED',
      'PENDING_REVIEW',
    ]);
    expect(
      await t.prisma.auditLog.count({ where: { entityId: lessonId, action: 'content.published' } }),
    ).toBe(1);

    // Editing a live lesson: back to DRAFT, snapshot untouched, still live.
    const edited = await t
      .call('PATCH', `/api/v1/admin/lessons/${lessonId}`, {
        token: editor.token,
        body: { title: 'Equivalent fractions (v2)' },
      })
      .expect(200);
    expect(edited.body).toMatchObject({
      status: 'DRAFT',
      isLive: true,
      title: 'Equivalent fractions (v2)',
      estimatedMinutes: 12,
      objectives: ['Spot equal fractions'],
    });
    const after = await t.prisma.lesson.findUniqueOrThrow({ where: { id: lessonId } });
    expect(after.publishedSnapshot).toEqual(row.publishedSnapshot);

    // Section edit keeps ids for retained sections, drops removed ones.
    const keep = detail.sections
      .slice(0, 2)
      .map((s) => ({ id: s.id, kind: s.kind, title: s.title, blocks: s.blocks }));
    const replaced = await t
      .call('PUT', `/api/v1/admin/lessons/${lessonId}/sections`, {
        token: editor.token,
        body: {
          sections: [
            ...keep,
            { kind: 'SUMMARY', title: 'Recap', blocks: [{ type: 'paragraph', text: 'Done!' }] },
          ],
        },
      })
      .expect(200);
    expect(replaced.body.sections.map((s: { id: string }) => s.id).slice(0, 2)).toEqual(
      keep.map((s) => s.id),
    );
    expect(replaced.body.sectionCount).toBe(3);

    // Re-publish increments the version and replaces the snapshot.
    await transition(editor.token, lessonId, 'PENDING_REVIEW').expect(201);
    await transition(reviewer.token, lessonId, 'APPROVED').expect(201);
    const v2 = await transition(reviewer.token, lessonId, 'PUBLISHED').expect(201);
    expect(v2.body.version).toBe(2);
    const final = await t.prisma.lesson.findUniqueOrThrow({ where: { id: lessonId } });
    expect((final.publishedSnapshot as { title: string; sections: unknown[] }).title).toBe(
      'Equivalent fractions (v2)',
    );
    expect((final.publishedSnapshot as { sections: unknown[] }).sections).toHaveLength(3);

    // Published lessons cannot be deleted; archive instead.
    const del = await t.call('DELETE', `/api/v1/admin/lessons/${lessonId}`, {
      token: editor.token,
    });
    expect(del.status).toBe(409);
    const archived = await transition(reviewer.token, lessonId, 'ARCHIVED').expect(201);
    expect(archived.body).toMatchObject({ status: 'ARCHIVED', isLive: false });
  });

  it('preview resolves question blocks without leaking answers', async () => {
    const { editor, sections, lessonId, question } = await setup();
    await t
      .call('PUT', `/api/v1/admin/lessons/${lessonId}/sections`, {
        token: editor.token,
        body: { sections },
      })
      .expect(200);
    const res = await t
      .call('GET', `/api/v1/admin/lessons/${lessonId}/preview`, { token: editor.token })
      .expect(200);
    const preview = res.body as LessonDetailDto;
    expect(preview).toMatchObject({
      title: 'Equivalent fractions',
      subject: { name: 'Mathematics', color: '#4F6BED' },
      progress: { completedSectionIds: [], status: 'NOT_STARTED' },
      nextLessonId: null,
    });
    const block = preview.sections[4]!.blocks[0]!;
    expect(block).toMatchObject({
      type: 'question',
      questionId: question.id,
      question: { questionId: question.id, type: 'SINGLE_CHOICE' },
    });
    expect(JSON.stringify(preview)).not.toContain('answerKey');
    expect(JSON.stringify(preview)).not.toContain('Multiply numerator and denominator');
  });

  it('validates block references, placement and permissions; deletes unpublished lessons', async () => {
    const { a, editor, reviewer, lessonId } = await setup();
    const bad = await t
      .call('PUT', `/api/v1/admin/lessons/${lessonId}/sections`, {
        token: editor.token,
        body: {
          sections: [
            {
              kind: 'KNOWLEDGE_CHECK',
              title: 'Quiz',
              blocks: [{ type: 'question', questionId: randomUUID() }],
            },
          ],
        },
      })
      .expect(400);
    expect(bad.body.error.code).toBe('VALIDATION_FAILED');

    const other = await t.factory.academics();
    await t
      .call('POST', '/api/v1/admin/lessons', {
        token: editor.token,
        body: { chapterId: a.chapter.id, topicId: other.topic.id, title: 'Wrong topic' },
      })
      .expect(400);
    await t
      .call('PUT', `/api/v1/admin/lessons/${lessonId}/sections`, {
        token: editor.token,
        body: {
          sections: [
            { kind: 'CONCEPT', title: 'Bad block', blocks: [{ type: 'video', url: 'x' }] },
          ],
        },
      })
      .expect(400);

    // Publishing an empty lesson is refused.
    await transition(editor.token, lessonId, 'PENDING_REVIEW').expect(201);
    await transition(reviewer.token, lessonId, 'APPROVED').expect(201);
    await transition(reviewer.token, lessonId, 'PUBLISHED').expect(400);

    const parent = await t.factory.parent();
    await t.call('GET', '/api/v1/admin/lessons', { token: parent.token }).expect(403);
    await t
      .call('POST', '/api/v1/admin/lessons', {
        token: reviewer.token,
        body: { chapterId: a.chapter.id, title: 'Nope' },
      })
      .expect(403);

    const list = await t
      .call('GET', '/api/v1/admin/lessons', {
        query: { chapterId: a.chapter.id, status: 'APPROVED' },
        token: reviewer.token,
      })
      .expect(200);
    expect(list.body).toMatchObject({
      total: 1,
      items: [{ id: lessonId, subject: { name: 'Mathematics' }, isLive: false }],
    });

    await t
      .call('DELETE', `/api/v1/admin/lessons/${lessonId}`, { token: editor.token })
      .expect(204);
    await t.call('GET', `/api/v1/admin/lessons/${lessonId}`, { token: editor.token }).expect(404);
  });
});
