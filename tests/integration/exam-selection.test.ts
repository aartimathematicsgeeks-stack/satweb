import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';
import { studentFixture, uuid } from './fixtures';

/**
 * Rule candidate pools:
 *  - a rule without chapter/topic draws only from the section's subject in the template's grade
 *    (e.g. an Achievers rule with just `difficulty: HARD`);
 *  - a chapter/topic rule may target the template's grade or the previous one (SOF Level 1 mixes in
 *    the previous class), but nothing older.
 */
describe('Exam rule selection by subject and grade', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  it('restricts difficulty-only rules to the section subject and allows previous-class chapters', async () => {
    const f = await studentFixture(t, { gradeLevel: 5 });
    const maths = f.a.subject;
    const grade4 =
      (await t.prisma.grade.findUnique({ where: { level: 4 } })) ??
      (await t.prisma.grade.create({ data: { level: 4, name: 'Class 4' } }));
    const grade3 =
      (await t.prisma.grade.findUnique({ where: { level: 3 } })) ??
      (await t.prisma.grade.create({ data: { level: 3, name: 'Class 3' } }));
    const science = await t.prisma.subject.create({
      data: { code: `SCI-${uuid().slice(0, 8)}`, name: 'Science' },
    });

    const topicIn = async (subjectId: string, gradeId: string, slug: string) => {
      const ch = await t.prisma.chapter.create({ data: { subjectId, gradeId, title: slug, slug } });
      const tp = await t.prisma.topic.create({ data: { chapterId: ch.id, title: slug, slug } });
      return { chapter: ch, topic: tp };
    };
    const sci5 = await topicIn(science.id, f.a.grade.id, 'sci-5');
    const math4 = await topicIn(maths.id, grade4.id, 'math-4');
    const math3 = await topicIn(maths.id, grade3.id, 'math-3');

    const ids = async (topicId: string, difficulty: 'EASY' | 'HARD', n: number) => {
      const out: string[] = [];
      for (let i = 0; i < n; i++)
        out.push((await t.factory.publishedQuestion(topicId, { difficulty })).question.id);
      return out;
    };
    const mathHard5 = await ids(f.a.topic.id, 'HARD', 3);
    await ids(f.a.topic.id, 'EASY', 2);
    await ids(sci5.topic.id, 'HARD', 4); // other subject, same grade: must not count
    const mathHard4 = await ids(math4.topic.id, 'HARD', 2); // previous grade: not for subject-wide rules
    await ids(math3.topic.id, 'EASY', 2);

    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const base = '/api/v1/admin/exam-templates';
    const created = await t
      .call('POST', base, {
        token: manager.token,
        body: { title: 'Pattern mock', gradeId: f.a.grade.id, durationMinutes: 20, isFree: true },
      })
      .expect(201);
    const id = created.body.id as string;

    // A chapter two classes below is rejected; the previous class is accepted.
    await t
      .call('PUT', `${base}/${id}/structure`, {
        token: manager.token,
        body: {
          sections: [
            {
              title: 'Old',
              subjectId: maths.id,
              rules: [{ chapterId: math3.chapter.id, count: 1, marksPerQuestion: 1 }],
            },
          ],
        },
      })
      .expect(400);
    const structure = {
      sections: [
        {
          title: 'Previous class',
          subjectId: maths.id,
          rules: [
            {
              chapterId: math4.chapter.id,
              questionType: 'SINGLE_CHOICE',
              count: 2,
              marksPerQuestion: 1,
            },
          ],
        },
        {
          title: 'Achievers Section',
          subjectId: maths.id,
          rules: [
            { difficulty: 'HARD', questionType: 'SINGLE_CHOICE', count: 3, marksPerQuestion: 3 },
          ],
        },
      ],
    };
    await t
      .call('PUT', `${base}/${id}/structure`, { token: manager.token, body: structure })
      .expect(200);

    const preview = (
      await t.call('GET', `${base}/${id}/preview`, { token: manager.token }).expect(200)
    ).body;
    expect(preview.isValid).toBe(true);
    expect(preview.sections[0].rules[0]).toMatchObject({ requested: 2, available: 2, ok: true });
    // Only the 3 HARD maths questions of Class 5 — not the science ones, not the Class 4 ones.
    expect(preview.sections[1].rules[0]).toMatchObject({ requested: 3, available: 3, ok: true });
    expect(preview.sections[1].rules[0].description).toBe(
      '3 questions hard single choice from any Mathematics chapter',
    );
    expect(preview.totalMarks).toBe(11);

    await t.prisma.examTemplate.update({
      where: { id },
      data: { status: 'PUBLISHED', publishedAt: new Date() },
    });
    const attempt = (
      await t
        .call('POST', `/api/v1/exams/${id}/attempts`, {
          token: f.token,
          body: { idempotencyKey: uuid() },
        })
        .expect(200)
    ).body;
    const [prevSection, achievers] = attempt.sections as { id: string }[];
    const picked = (sectionId: string) =>
      (attempt.questions as { sectionId: string; question: { questionId: string } }[])
        .filter((q) => q.sectionId === sectionId)
        .map((q) => q.question.questionId)
        .sort();
    expect(picked(prevSection!.id)).toEqual([...mathHard4].sort());
    expect(picked(achievers!.id)).toEqual([...mathHard5].sort());
  });
});
