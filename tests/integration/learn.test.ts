import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';
import { publishedLesson, studentFixture } from './fixtures';

describe('Learn: scope, lessons and progress', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  it('serves only in-scope, published content and 404s everything else', async () => {
    const f = await studentFixture(t);
    // Same grade but not in the effective syllabus → out of scope.
    const unmapped = await t.prisma.chapter.create({
      data: {
        subjectId: f.a.subject.id,
        gradeId: f.a.grade.id,
        title: 'Unmapped',
        slug: `unmapped-${Date.now()}`,
      },
    });
    const { lesson } = await publishedLesson(t, f.a.chapter.id);
    const { lesson: hidden } = await publishedLesson(t, unmapped.id, { title: 'Hidden' });
    const { lesson: draft } = await publishedLesson(t, f.a.chapter.id, {
      title: 'Draft',
      snapshot: false,
      status: 'DRAFT',
    });
    const { lesson: archived } = await publishedLesson(t, f.a.chapter.id, {
      title: 'Archived',
      status: 'ARCHIVED',
    });
    const other = await studentFixture(t, { gradeLevel: 4 });
    const { lesson: otherGrade } = await publishedLesson(t, other.a.chapter.id, {
      title: 'Other grade',
    });

    const subjects = await t.call('GET', '/api/v1/learn/subjects', { token: f.token }).expect(200);
    expect(subjects.body).toHaveLength(1);
    expect(subjects.body[0]).toMatchObject({
      chapterCount: 1,
      lessonsTotal: 1,
      lessonsCompleted: 0,
      lessonProgress: null,
    });

    const chapters = await t
      .call('GET', `/api/v1/learn/subjects/${f.a.subject.id}/chapters`, { token: f.token })
      .expect(200);
    expect(chapters.body.map((c: { id: string }) => c.id)).toEqual([f.a.chapter.id]);
    await t.call('GET', `/api/v1/learn/chapters/${unmapped.id}`, { token: f.token }).expect(404);
    await t
      .call('GET', `/api/v1/learn/subjects/${other.a.subject.id}/chapters`, { token: f.token })
      .expect(404);

    await t.call('GET', `/api/v1/learn/lessons/${lesson.id}`, { token: f.token }).expect(200);
    for (const id of [hidden.id, draft.id, archived.id, otherGrade.id])
      await t.call('GET', `/api/v1/learn/lessons/${id}`, { token: f.token }).expect(404);
    await t.call('GET', '/api/v1/learn/lessons/not-a-uuid', { token: f.token }).expect(404);
    // Parents cannot use student-only routes.
    await t.call('GET', '/api/v1/learn/subjects', { token: f.parent.token }).expect(403);
  });

  it('falls back to all active chapters of the grade when no syllabus maps chapters', async () => {
    const f = await studentFixture(t);
    await t.prisma.syllabusVersion.deleteMany({});
    const extra = await t.prisma.chapter.create({
      data: {
        subjectId: f.a.subject.id,
        gradeId: f.a.grade.id,
        title: 'Decimals',
        slug: `dec-${Date.now()}`,
        order: 2,
      },
    });
    await t.prisma.chapter.create({
      data: {
        subjectId: f.a.subject.id,
        gradeId: f.a.grade.id,
        title: 'Inactive',
        slug: `inactive-${Date.now()}`,
        isActive: false,
      },
    });
    const res = await t
      .call('GET', `/api/v1/learn/subjects/${f.a.subject.id}/chapters`, { token: f.token })
      .expect(200);
    expect(res.body.map((c: { id: string }) => c.id).sort()).toEqual(
      [f.a.chapter.id, extra.id].sort(),
    );
  });

  it('serves lesson question blocks safely and checks answers server-side', async () => {
    const f = await studentFixture(t);
    const { question } = await t.factory.publishedQuestion(f.a.topic.id);
    const { question: unpublished } = await t.factory.publishedQuestion(f.a.topic.id);
    await t.prisma.question.update({
      where: { id: unpublished.id },
      data: { archivedAt: new Date() },
    });
    const { question: notInLesson } = await t.factory.publishedQuestion(f.a.topic2.id);
    const { lesson } = await publishedLesson(t, f.a.chapter.id, {
      topicId: f.a.topic.id,
      sections: [
        { kind: 'CONCEPT', blocks: [{ type: 'paragraph', text: 'Halves' }] },
        {
          kind: 'KNOWLEDGE_CHECK',
          blocks: [
            { type: 'question', questionId: question.id },
            { type: 'question', questionId: unpublished.id },
          ],
        },
      ],
    });
    const res = await t
      .call('GET', `/api/v1/learn/lessons/${lesson.id}`, { token: f.token })
      .expect(200);
    const blocks = res.body.sections[1].blocks;
    expect(blocks[0].question.questionId).toBe(question.id);
    expect(blocks[1].question).toBeNull();
    const raw = JSON.stringify(res.body);
    expect(raw).not.toContain('answerKey');
    expect(raw).not.toContain('Multiply numerator');
    expect(raw).not.toContain('Try doubling');

    const wrong = await t
      .call('POST', `/api/v1/learn/lessons/${lesson.id}/check`, {
        token: f.token,
        body: { questionId: question.id, response: { type: 'SINGLE_CHOICE', optionKey: 'A' } },
      })
      .expect(200);
    expect(wrong.body).toMatchObject({
      isCorrect: false,
      scoreFraction: 0,
      correctAnswer: { type: 'SINGLE_CHOICE', correct: 'B' },
    });
    await t
      .call('POST', `/api/v1/learn/lessons/${lesson.id}/check`, {
        token: f.token,
        body: { questionId: notInLesson.id, response: { type: 'SINGLE_CHOICE', optionKey: 'B' } },
      })
      .expect(404);
    const attempt = await t.prisma.questionAttempt.findFirstOrThrow({
      where: { studentId: f.student.id },
    });
    expect(attempt.sessionId).toBeNull();
    const tp = await t.prisma.studentTopicProgress.findUniqueOrThrow({
      where: { studentId_topicId: { studentId: f.student.id, topicId: f.a.topic.id } },
    });
    expect(tp.attempted).toBe(1);
  });

  it('fills the knowledge check up to 30 questions (an admin setting) from the lesson skill', async () => {
    const f = await studentFixture(t);
    const difficulties = ['EASY', 'MEDIUM', 'HARD', 'CHALLENGE'] as const;
    const pool = [];
    for (let i = 0; i < 40; i++)
      pool.push(
        (await t.factory.publishedQuestion(f.a.topic.id, { difficulty: difficulties[i % 4] }))
          .question,
      );
    const { question: otherSkill } = await t.factory.publishedQuestion(f.a.topic2.id);
    const authored = pool[0]!;
    const { lesson } = await publishedLesson(t, f.a.chapter.id, {
      topicId: f.a.topic.id,
      sections: [
        { kind: 'CONCEPT', blocks: [{ type: 'paragraph', text: 'Halves' }] },
        {
          kind: 'KNOWLEDGE_CHECK',
          blocks: [
            { type: 'paragraph', text: 'Try one test-style question before you practice.' },
            { type: 'question', questionId: authored.id },
          ],
        },
      ],
    });
    const get = () =>
      t.call('GET', `/api/v1/learn/lessons/${lesson.id}`, { token: f.token }).expect(200);
    const res = await get();
    const blocks = res.body.sections[1].blocks as {
      type: string;
      text?: string;
      questionId?: string;
      question: unknown;
    }[];
    expect(blocks[0]!.text).toBe('Try these 30 test-style questions before you practice.');
    const ids = blocks.filter((b) => b.type === 'question').map((b) => b.questionId!);
    expect(ids).toHaveLength(30);
    expect(ids[0]).toBe(authored.id);
    expect(new Set(ids).size).toBe(30);
    expect(blocks.filter((b) => b.type === 'question').every((b) => b.question)).toBe(true);
    expect(ids).not.toContain(otherSkill.id);
    // Same lesson, same set.
    const again = (await get()).body.sections[1].blocks
      .filter((b: { type: string }) => b.type === 'question')
      .map((b: { questionId: string }) => b.questionId);
    expect(again).toEqual(ids);

    await t
      .call('POST', `/api/v1/learn/lessons/${lesson.id}/check`, {
        token: f.token,
        body: { questionId: ids[14], response: { type: 'SINGLE_CHOICE', optionKey: 'B' } },
      })
      .expect(200);
    await t
      .call('POST', `/api/v1/learn/lessons/${lesson.id}/check`, {
        token: f.token,
        body: { questionId: otherSkill.id, response: { type: 'SINGLE_CHOICE', optionKey: 'B' } },
      })
      .expect(404);

    // An admin changes the size under Settings; bad values are refused.
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const setting = '/api/v1/admin/settings/learn.knowledge_check_questions';
    for (const value of [0, 101, 2.5, '10'])
      await t.call('PATCH', setting, { token: admin.token, body: { value } }).expect(400);
    await t.call('PATCH', setting, { token: admin.token, body: { value: 10 } }).expect(200);
    const smaller = (await get()).body.sections[1].blocks.filter(
      (b: { type: string }) => b.type === 'question',
    );
    expect(smaller).toHaveLength(10);
  });

  it('records section progress idempotently and completes the lesson once', async () => {
    const f = await studentFixture(t);
    const { lesson, sections } = await publishedLesson(t, f.a.chapter.id);
    const { lesson: next } = await publishedLesson(t, f.a.chapter.id, {
      title: 'Next lesson',
      order: 1,
    });
    const url = `/api/v1/learn/lessons/${lesson.id}/progress`;

    const first = await t
      .call('POST', url, { token: f.token, body: { sectionId: sections[0].id, timeSpentSec: 60 } })
      .expect(200);
    expect(first.body).toEqual({
      completedSectionIds: [sections[0].id],
      status: 'IN_PROGRESS',
      xpAwarded: 5,
    });
    const again = await t
      .call('POST', url, { token: f.token, body: { sectionId: sections[0].id, timeSpentSec: 60 } })
      .expect(200);
    expect(again.body.xpAwarded).toBe(0);
    await t
      .call('POST', url, {
        token: f.token,
        body: { sectionId: '0190a0a0-0000-7000-8000-000000000000' },
      })
      .expect(404);

    const dash1 = await t.call('GET', '/api/v1/student/dashboard', { token: f.token }).expect(200);
    expect(dash1.body.continueLearning).toMatchObject({
      lessonId: lesson.id,
      sectionsCompleted: 1,
      sectionsTotal: 2,
    });

    const done = await t
      .call('POST', url, { token: f.token, body: { sectionId: sections[1].id, timeSpentSec: 30 } })
      .expect(200);
    expect(done.body).toEqual({
      completedSectionIds: sections.map((s) => s.id),
      status: 'COMPLETED',
      xpAwarded: 25,
    });

    const detail = await t
      .call('GET', `/api/v1/learn/lessons/${lesson.id}`, { token: f.token })
      .expect(200);
    expect(detail.body.progress.status).toBe('COMPLETED');
    expect(detail.body.nextLessonId).toBe(next.id);

    const progress = await t.prisma.studentProgress.findFirstOrThrow({
      where: { studentId: f.student.id },
    });
    expect(progress).toMatchObject({
      lessonsCompleted: 1,
      totalXp: 30,
      currentStreak: 1,
      learningSeconds: 90,
    });
    const activities = await t.prisma.learningActivity.findMany({
      where: { studentId: f.student.id },
    });
    expect(activities.filter((a) => a.type === 'LESSON_COMPLETED')).toHaveLength(1);

    const dash = await t.call('GET', '/api/v1/student/dashboard', { token: f.token }).expect(200);
    expect(dash.body.student.id).toBe(f.student.id);
    expect(dash.body.continueLearning).toBeNull();
    expect(dash.body.progress.totals.lessonsCompleted).toBe(1);
    expect(dash.body.subjects[0].lessonsCompleted).toBe(1);
    // Lesson progress counts lessons only: one of the chapter's two lessons is done.
    expect(dash.body.subjects[0].lessonProgress).toBe(0.5);
    const chapters = await t
      .call('GET', `/api/v1/learn/subjects/${f.a.subject.id}/chapters`, { token: f.token })
      .expect(200);
    expect(chapters.body[0].lessonProgress).toBe(0.5);
    expect(dash.body.dailyChallenge.questionCount).toBe(0);
    const me = await t.call('GET', '/api/v1/student/me', { token: f.token }).expect(200);
    expect(me.body.displayName).toBe(f.student.displayName);
  });
});
