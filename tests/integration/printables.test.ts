import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import type { PrintablePaperDto, PrintablesCatalogDto } from '@/shared/types';
import { WORKSHEET_DAILY_LIMIT } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';
import { publishedTemplate, studentFixture } from './fixtures';

const questionIds = (p: PrintablePaperDto) =>
  p.sections.flatMap((s) => s.questions.map((q) => q.question.questionId));

describe('Printables (offline exam papers and worksheets)', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  async function setup(questions = 10) {
    const f = await studentFixture(t);
    const qs = [];
    for (let i = 0; i < questions; i++)
      qs.push(
        await t.factory.publishedQuestion(i % 2 ? f.a.topic.id : f.a.topic2.id, {
          difficulty: (['EASY', 'MEDIUM', 'HARD'] as const)[i % 3],
          stem: `Question stem ${i}`,
        }),
      );
    const template = await publishedTemplate(t, f.a.grade.id, {
      title: 'Fractions Mock',
      shuffleQuestions: true,
      sections: [
        {
          title: 'Part A',
          subjectId: f.a.subject.id,
          rules: [{ chapterId: f.a.chapter.id, count: 3, marks: 1 }],
        },
        {
          title: 'Part B',
          rules: [{ topicId: f.a.topic.id, count: 2, marks: 3, negative: 1 }],
        },
      ],
    });
    return { ...f, qs, template };
  }

  const paper = async (token: string, templateId: string, seed?: string) =>
    (
      await t
        .call('GET', `/api/v1/exams/${templateId}/paper`, { token, query: seed ? { seed } : {} })
        .expect(200)
    ).body as PrintablePaperDto;

  it('generates an exam paper that follows the pattern, includes an answer key and creates no attempt', async () => {
    const f = await setup();
    const p = await paper(f.token, f.template.id);
    expect(p).toMatchObject({
      kind: 'EXAM',
      title: 'Fractions Mock',
      subtitle: 'Mock test',
      className: 'Class 5',
      subjectName: 'Mathematics',
      durationMinutes: 30,
      totalMarks: 9,
    });
    expect(p.studentName).toMatch(/^Kid /); // pre-printed on the Name line
    expect(p.seed).toMatch(/^[0-9a-f]{8}$/);
    expect(p.sections.map((s) => [s.title, s.questions.length])).toEqual([
      ['Part A', 3],
      ['Part B', 2],
    ]);
    expect(p.sections.flatMap((s) => s.questions.map((q) => q.number))).toEqual([1, 2, 3, 4, 5]);
    expect(p.sections[0].questions.every((q) => q.marks === 1 && q.negativeMarks === 0)).toBe(true);
    expect(p.sections[1].questions.every((q) => q.marks === 3 && q.negativeMarks === 1)).toBe(true);
    // Part B is drawn from topic 1 only; no duplicates across rules.
    const topicOne = new Set(f.qs.filter((_, i) => i % 2).map((q) => q.question.id));
    expect(p.sections[1].questions.every((q) => topicOne.has(q.question.questionId))).toBe(true);
    expect(new Set(questionIds(p)).size).toBe(5);
    // Student-safe question DTOs; the key lives only in answerKey.
    expect(JSON.stringify(p.sections)).not.toContain('answerKey');
    expect(JSON.stringify(p.sections)).not.toContain('Multiply numerator');
    expect(p.answerKey.map((a) => a.number)).toEqual([1, 2, 3, 4, 5]);
    expect(p.answerKey[0]).toMatchObject({
      correctAnswer: { type: 'SINGLE_CHOICE', correct: 'B' },
      explanation: 'Multiply numerator and denominator by 2.',
    });
    expect(await t.prisma.examAttempt.count()).toBe(0);

    // Downloading doesn't consume attempts: the list still shows 0 used.
    const list = await t.call('GET', '/api/v1/exams', { token: f.token }).expect(200);
    expect(list.body[0]).toMatchObject({ attemptsUsed: 0, inProgressAttemptId: null });
  });

  it('is deterministic by seed and varies without one', async () => {
    const f = await setup(12);
    const a = await paper(f.token, f.template.id, 'family-1');
    const b = await paper(f.token, f.template.id, 'family-1');
    expect(a.seed).toBe('family-1');
    expect(questionIds(b)).toEqual(questionIds(a));
    const seeds = new Set<string>();
    const sets = new Set<string>();
    for (let i = 0; i < 5; i++) {
      const p = await paper(f.token, f.template.id);
      seeds.add(p.seed);
      sets.add(questionIds(p).join(','));
    }
    expect(seeds.size).toBe(5);
    expect(sets.size).toBeGreaterThan(1);
    // The returned random seed regenerates the same paper.
    const r = await paper(f.token, f.template.id);
    expect(questionIds(await paper(f.token, f.template.id, r.seed))).toEqual(questionIds(r));

    await t
      .call('GET', `/api/v1/exams/${f.template.id}/paper`, {
        token: f.token,
        query: { seed: 'bad seed!' },
      })
      .expect(400);
  });

  it('respects template accessibility: paid papers need the plan, other grades and drafts are hidden', async () => {
    const f = await setup();
    const paid = await publishedTemplate(t, f.a.grade.id, {
      title: 'Paid',
      isFree: false,
      sections: [{ rules: [{ chapterId: f.a.chapter.id, count: 2 }] }],
    });
    // The free-tier monthly attempt allowance would let them start it online, but a paper needs the
    // plan once the free plan's daily downloads are used up (two worksheets here).
    for (const q of [{ chapterId: f.a.chapter.id }, { topicId: f.a.topic.id }])
      await t.call('GET', '/api/v1/learn/worksheet', { token: f.token, query: q }).expect(200);
    const blocked = await t
      .call('GET', `/api/v1/exams/${paid.id}/paper`, { token: f.token })
      .expect(402);
    expect(blocked.body.error.code).toBe('ENTITLEMENT_REQUIRED');
    await t
      .call('GET', `/api/v1/students/${f.student.id}/exams/${paid.id}/paper`, {
        token: f.parent.token,
      })
      .expect(402);
    await t.prisma.entitlement.create({
      data: { userId: f.parent.user.id, featureKey: 'exams.mock', source: 'ADMIN' },
    });
    await paper(f.token, paid.id);

    const other = await t.factory.academics({ gradeLevel: 7 });
    const otherGrade = await publishedTemplate(t, other.grade.id, {
      sections: [{ rules: [{ count: 1 }] }],
    });
    await t.call('GET', `/api/v1/exams/${otherGrade.id}/paper`, { token: f.token }).expect(404);
    await t.prisma.examTemplate.update({ where: { id: paid.id }, data: { status: 'DRAFT' } });
    await t.call('GET', `/api/v1/exams/${paid.id}/paper`, { token: f.token }).expect(404);

    const big = await publishedTemplate(t, f.a.grade.id, {
      sections: [{ rules: [{ chapterId: f.a.chapter.id, count: 50 }] }],
    });
    const short = await t
      .call('GET', `/api/v1/exams/${big.id}/paper`, { token: f.token })
      .expect(409);
    expect(short.body.error.details.shortages[0]).toMatchObject({ requested: 50 });
    expect(await t.prisma.examAttempt.count()).toBe(0);
  });

  it('lets a linked parent download papers and worksheets, and nobody else', async () => {
    const f = await setup();
    const viaParent = (
      await t
        .call('GET', `/api/v1/students/${f.student.id}/exams/${f.template.id}/paper`, {
          token: f.parent.token,
          query: { seed: 'abc' },
        })
        .expect(200)
    ).body as PrintablePaperDto;
    expect(questionIds(viaParent)).toEqual(questionIds(await paper(f.token, f.template.id, 'abc')));

    const ws = await t
      .call('GET', `/api/v1/students/${f.student.id}/worksheet`, {
        token: f.parent.token,
        query: { chapterId: f.a.chapter.id, count: 5 },
      })
      .expect(200);
    expect(ws.body.kind).toBe('WORKSHEET');

    const stranger = await studentFixture(t, { parentName: 'Stranger' });
    for (const path of [
      `/api/v1/students/${f.student.id}/printables`,
      `/api/v1/students/${f.student.id}/exams/${f.template.id}/paper`,
      `/api/v1/students/${f.student.id}/worksheet?chapterId=${f.a.chapter.id}`,
    ]) {
      await t.call('GET', path, { token: stranger.parent.token }).expect(404);
      // Another student can't fetch this child's printables either.
      await t.call('GET', path, { token: stranger.token }).expect(404);
    }
    // The child may use the /students/:id variant for itself.
    await t
      .call('GET', `/api/v1/students/${f.student.id}/printables`, { token: f.token })
      .expect(200);
    // Student-only routes reject parents.
    await t
      .call('GET', `/api/v1/exams/${f.template.id}/paper`, { token: f.parent.token })
      .expect(403);
    expect(await t.prisma.examAttempt.count()).toBe(0);
  });

  it('builds chapter and topic worksheets within scope, deterministic by seed', async () => {
    const f = await setup(10);
    // Many worksheets in one day: give the family a paid plan (the free-plan limit is tested below).
    await t.prisma.entitlement.create({
      data: { userId: f.parent.user.id, featureKey: 'practice.unlimited', source: 'ADMIN' },
    });
    const ws = async (query: Record<string, string | number>) =>
      (await t.call('GET', '/api/v1/learn/worksheet', { token: f.token, query }).expect(200))
        .body as PrintablePaperDto;

    const chapter = await ws({ chapterId: f.a.chapter.id, count: 8, seed: 's1' });
    expect(chapter).toMatchObject({
      kind: 'WORKSHEET',
      title: 'Fractions worksheet',
      subjectName: 'Mathematics',
      className: 'Class 5',
      totalMarks: 8,
      seed: 's1',
      studentName: expect.stringMatching(/^Kid /),
    });
    expect(chapter.durationMinutes).toBeGreaterThanOrEqual(5);
    expect(chapter.sections).toHaveLength(1);
    expect(questionIds(chapter)).toHaveLength(8);
    expect(new Set(questionIds(chapter)).size).toBe(8);
    expect(chapter.answerKey.map((a) => a.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    // Balanced mix, easiest first.
    const diffs = chapter.sections[0].questions.map((q) => q.question.difficulty);
    expect(diffs.indexOf('HARD')).toBeGreaterThan(diffs.lastIndexOf('EASY'));
    expect(questionIds(await ws({ chapterId: f.a.chapter.id, count: 8, seed: 's1' }))).toEqual(
      questionIds(chapter),
    );

    const topic = await ws({ topicId: f.a.topic.id, count: 5 });
    const inTopic = new Set(f.qs.filter((_, i) => i % 2).map((q) => q.question.id));
    expect(questionIds(topic).every((id) => inTopic.has(id))).toBe(true);
    expect(topic.subtitle).toBe('Fractions');

    const hard = await ws({ chapterId: f.a.chapter.id, difficulty: 'HARD', count: 5 });
    expect(hard.sections[0].questions.every((q) => q.question.difficulty === 'HARD')).toBe(true);
    expect(questionIds(hard).length).toBeLessThan(5); // only the available hard questions

    // Validation: exactly one of chapterId/topicId; count 5–40.
    await t.call('GET', '/api/v1/learn/worksheet', { token: f.token }).expect(400);
    await t
      .call('GET', '/api/v1/learn/worksheet', {
        token: f.token,
        query: { chapterId: f.a.chapter.id, topicId: f.a.topic.id },
      })
      .expect(400);
    for (const count of [4, 41])
      await t
        .call('GET', '/api/v1/learn/worksheet', {
          token: f.token,
          query: { chapterId: f.a.chapter.id, count },
        })
        .expect(400);

    // Out of scope (another grade's chapter) → 404; chapter with no questions → 409.
    const other = await t.factory.academics({ gradeLevel: 7 });
    await t.factory.publishedQuestion(other.topic.id);
    await t
      .call('GET', '/api/v1/learn/worksheet', {
        token: f.token,
        query: { chapterId: other.chapter.id },
      })
      .expect(404);
    await t
      .call('GET', '/api/v1/learn/worksheet', {
        token: f.token,
        query: { topicId: other.topic.id },
      })
      .expect(404);
    const empty = await t.prisma.chapter.create({
      data: { subjectId: f.a.subject.id, gradeId: f.a.grade.id, title: 'Empty', slug: 'empty-x' },
    });
    await t.prisma.syllabusChapter.create({
      data: { syllabusVersionId: f.a.syllabus.id, chapterId: empty.id },
    });
    await t
      .call('GET', '/api/v1/learn/worksheet', { token: f.token, query: { chapterId: empty.id } })
      .expect(409);
    expect(await t.prisma.practiceSession.count()).toBe(0);
  });

  it('lists printable papers and chapters for the parent page', async () => {
    const f = await setup(4);
    await publishedTemplate(t, f.a.grade.id, {
      title: 'Paid',
      isFree: false,
      sections: [{ rules: [{ chapterId: f.a.chapter.id, count: 2, marks: 2 }] }],
    });
    const res = await t
      .call('GET', `/api/v1/students/${f.student.id}/printables`, { token: f.parent.token })
      .expect(200);
    const c = res.body as PrintablesCatalogDto;
    expect(c).toMatchObject({ studentId: f.student.id, className: 'Class 5' });
    expect(c.exams.map((e) => [e.title, e.isFree, e.downloadable])).toEqual([
      ['Fractions Mock', true, true],
      // Free plan: a paid paper can be downloaded with one of today's free downloads.
      ['Paid', false, true],
    ]);
    expect(c.worksheetsToday).toEqual({ limit: 2, used: 0 });
    expect(c.exams[0]).toMatchObject({ totalQuestions: 5, totalMarks: 9, durationMinutes: 30 });
    expect(c.subjects).toHaveLength(1);
    expect(c.subjects[0].chapters[0]).toMatchObject({
      id: f.a.chapter.id,
      questionsAvailable: 4,
    });
    expect(c.subjects[0].chapters[0].topics.map((tp) => tp.questionsAvailable)).toEqual([2, 2]);
  });

  it('free plan: 2 different worksheets a day per child; repeats are free; paid plans unlimited', async () => {
    const f = await setup();
    const ws = (token: string, query: Record<string, string | number>) =>
      t.call('GET', `/api/v1/students/${f.student.id}/worksheet`, { token, query });
    const catalogue = async () =>
      (
        await t
          .call('GET', `/api/v1/students/${f.student.id}/printables`, { token: f.parent.token })
          .expect(200)
      ).body as PrintablesCatalogDto;

    expect((await catalogue()).worksheetsToday).toEqual({ limit: 2, used: 0 });
    await ws(f.parent.token, { chapterId: f.a.chapter.id, count: 5 }).expect(200);
    // The same chapter again (a new set, another length) does not count twice.
    await ws(f.parent.token, { chapterId: f.a.chapter.id, count: 6, seed: 'x' }).expect(200);
    await ws(f.token, { topicId: f.a.topic.id, count: 5 }).expect(200);
    expect((await catalogue()).worksheetsToday).toEqual({ limit: 2, used: 2 });
    // A third different worksheet asks for the paid plan, with its own reason.
    const blocked = await ws(f.parent.token, { topicId: f.a.topic2.id, count: 5 }).expect(402);
    expect(blocked.body.error.code).toBe('ENTITLEMENT_REQUIRED');
    expect(blocked.body.error.details.feature).toBe(WORKSHEET_DAILY_LIMIT);
    // Today's worksheets can still be opened again.
    await ws(f.parent.token, { topicId: f.a.topic.id, count: 5 }).expect(200);
    expect(await t.prisma.worksheetDownload.count()).toBe(2);

    // Yesterday's downloads don't count today.
    await t.prisma.worksheetDownload.updateMany({
      data: { createdAt: new Date(Date.now() - 48 * 3600_000) },
    });
    await ws(f.parent.token, { topicId: f.a.topic2.id, count: 5 }).expect(200);

    // Paid mock papers share the same 2 downloads; free papers never count.
    await t.prisma.worksheetDownload.updateMany({
      data: { createdAt: new Date(Date.now() - 48 * 3600_000) },
    });
    const paid = await publishedTemplate(t, f.a.grade.id, {
      title: 'Paid',
      isFree: false,
      sections: [{ rules: [{ chapterId: f.a.chapter.id, count: 2 }] }],
    });
    const paperFor = (templateId: string, seed?: string) =>
      t.call('GET', `/api/v1/students/${f.student.id}/exams/${templateId}/paper`, {
        token: f.parent.token,
        query: seed ? { seed } : {},
      });
    const paidItem = async () => (await catalogue()).exams.find((e) => e.id === paid.id)!;
    expect((await paidItem()).downloadable).toBe(true);
    await paperFor(paid.id).expect(200);
    await paperFor(paid.id, 'again').expect(200); // a new copy of the same paper: free
    await paperFor(f.template.id).expect(200); // the free paper never counts
    await ws(f.parent.token, { chapterId: f.a.chapter.id, count: 5 }).expect(200);
    expect((await catalogue()).worksheetsToday).toEqual({ limit: 2, used: 2 });
    expect((await paidItem()).downloadable).toBe(true); // already downloaded today
    const paid2 = await publishedTemplate(t, f.a.grade.id, {
      title: 'Paid 2',
      isFree: false,
      sections: [{ rules: [{ chapterId: f.a.chapter.id, count: 2 }] }],
    });
    expect((await catalogue()).exams.find((e) => e.id === paid2.id)!.downloadable).toBe(false);
    const over = await paperFor(paid2.id).expect(402);
    expect(over.body.error.details.feature).toBe(WORKSHEET_DAILY_LIMIT);

    // A paid plan has no limit.
    await t.prisma.entitlement.create({
      data: { userId: f.parent.user.id, featureKey: 'practice.unlimited', source: 'ADMIN' },
    });
    expect((await catalogue()).worksheetsToday).toBeNull();
    await ws(f.parent.token, { chapterId: f.a.chapter.id, count: 7, seed: 'y' }).expect(200);
    await ws(f.parent.token, { topicId: f.a.topic.id, count: 7, seed: 'y' }).expect(200);
  });
});
