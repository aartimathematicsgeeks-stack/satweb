import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { ensureSeedPassage } from '@/server/modules/questions/domain/passage';
import { createTestApp, type TestApp } from './harness';
import { publishedTemplate, studentFixture, uuid } from './fixtures';

/** Tiny fixture text (not real content). */
const PASSAGE = {
  title: 'The red kite',
  body: 'Asha made a **red** kite.\nOn Sunday it flew higher than the school roof.',
  source: 'Test fixture',
};

const question = (topicId: string, extra: Record<string, unknown> = {}) => ({
  type: 'SINGLE_CHOICE',
  topicId,
  difficulty: 'EASY',
  stem: 'What colour was the kite?',
  options: [
    { key: 'A', label: 'Red' },
    { key: 'B', label: 'Blue' },
    { key: 'C', label: 'Green' },
    { key: 'D', label: 'Yellow' },
  ],
  answerKey: { type: 'SINGLE_CHOICE', correct: 'A' },
  explanation: 'The passage says the kite was red.',
  ...extra,
});

describe('Passage sets', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  /** A published passage with `n` published questions on the topic (positions 1…n). */
  async function passageSet(topicId: string, n: number, title = PASSAGE.title) {
    const p = await t.prisma.passage.create({
      data: { ...PASSAGE, title, contentHash: `hash-${uuid()}` },
    });
    const qs = [];
    for (let i = 1; i <= n; i++) {
      const q = await t.factory.publishedQuestion(topicId, { stem: `${title}: question ${i}?` });
      await t.prisma.questionVersion.update({
        where: { id: q.version.id },
        data: { passageId: p.id, passageOrder: i },
      });
      qs.push(q);
    }
    return { passage: p, qs };
  }

  it('writes a passage question through the admin API, versioning the passage link', async () => {
    const a = await t.factory.academics();
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const parent = await t.factory.parent();

    await t
      .call('POST', '/api/v1/admin/passages', { token: parent.token, body: PASSAGE })
      .expect(403);
    const created = await t
      .call('POST', '/api/v1/admin/passages', { token: manager.token, body: PASSAGE })
      .expect(201);
    expect(created.body).toMatchObject({ ...PASSAGE, externalId: null, questionCount: 0 });
    const passageId = created.body.id as string;

    // Unknown passage and a position without a passage are rejected.
    await t
      .call('POST', '/api/v1/admin/questions', {
        token: manager.token,
        body: question(a.topic.id, { passageId: uuid(), passageOrder: 1 }),
      })
      .expect(400);
    await t
      .call('POST', '/api/v1/admin/questions', {
        token: manager.token,
        body: question(a.topic.id, { passageOrder: 1 }),
      })
      .expect(400);

    const q = await t
      .call('POST', '/api/v1/admin/questions', {
        token: manager.token,
        body: question(a.topic.id, { passageId, passageOrder: 2 }),
      })
      .expect(201);
    expect(q.body.current).toMatchObject({
      passageOrder: 2,
      passage: { id: passageId, title: PASSAGE.title, body: PASSAGE.body },
    });
    const preview = await t
      .call('GET', `/api/v1/admin/questions/${q.body.id}/preview`, { token: manager.token })
      .expect(200);
    expect(preview.body.question).toMatchObject({
      passage: { id: passageId, source: PASSAGE.source },
      passageOrder: 2,
    });
    const listed = await t
      .call('GET', '/api/v1/admin/passages', { token: manager.token, query: { q: 'red kite' } })
      .expect(200);
    expect(listed.body.items).toEqual([
      expect.objectContaining({ id: passageId, questionCount: 1 }),
    ]);

    // The same stem on another passage is not a duplicate (the passage is part of the hash).
    const other = await t
      .call('POST', '/api/v1/admin/passages', {
        token: manager.token,
        body: { ...PASSAGE, body: `${PASSAGE.body} The end.` },
      })
      .expect(201);
    const twin = await t
      .call('POST', '/api/v1/admin/questions', {
        token: manager.token,
        body: question(a.topic.id, { passageId: other.body.id, passageOrder: 2 }),
      })
      .expect(201);
    const hashes = await t.prisma.question.findMany({
      where: { id: { in: [q.body.id, twin.body.id] } },
      select: { contentHash: true },
    });
    expect(new Set(hashes.map((h) => h.contentHash)).size).toBe(2);

    // Publish v1, then relink to the corrected passage: v2 uses it, v1 keeps the old one.
    await t.prisma.questionVersion.updateMany({
      where: { questionId: q.body.id },
      data: { status: 'PUBLISHED' },
    });
    const v1 = await t.prisma.questionVersion.findFirstOrThrow({
      where: { questionId: q.body.id },
    });
    await t.prisma.question.update({
      where: { id: q.body.id },
      data: { status: 'PUBLISHED', publishedVersionId: v1.id },
    });
    const updated = await t
      .call('PUT', `/api/v1/admin/questions/${q.body.id}`, {
        token: manager.token,
        body: question(a.topic.id, { passageId: other.body.id, passageOrder: 2 }),
      })
      .expect(200);
    expect(updated.body.currentVersion).toBe(2);
    expect(updated.body.current.passage.id).toBe(other.body.id);
    const versions = await t
      .call('GET', `/api/v1/admin/questions/${q.body.id}/versions`, { token: manager.token })
      .expect(200);
    expect(versions.body.map((v: { passage: { id: string } }) => v.passage.id)).toEqual([
      other.body.id,
      passageId,
    ]);
  });

  it('seeded passages are reused by content and a corrected passage is a new row', async () => {
    const ref = { externalId: 'seed:3:ENG:reading:comprehension:passage-kite', ...PASSAGE };
    const first = await ensureSeedPassage(t.prisma, ref);
    expect(await ensureSeedPassage(t.prisma, ref)).toBe(first);
    const fixed = await ensureSeedPassage(t.prisma, { ...ref, body: `${PASSAGE.body} Fixed.` });
    expect(fixed).not.toBe(first);
    const rows = await t.prisma.passage.findMany({ where: { externalId: ref.externalId } });
    expect(rows.map((r) => r.body).sort()).toEqual([PASSAGE.body, `${PASSAGE.body} Fixed.`]);
  });

  it('a mock with a passage-set rule keeps sets together, in order, and freezes the passages', async () => {
    const f = await studentFixture(t);
    const sets = [
      await passageSet(f.a.topic.id, 3, 'Passage A'),
      await passageSet(f.a.topic.id, 4, 'Passage B'),
      await passageSet(f.a.topic.id, 1, 'Passage C'), // too short for 2 per passage
    ];
    const singles = [];
    for (let i = 0; i < 3; i++)
      singles.push(await t.factory.publishedQuestion(f.a.topic2.id, { stem: `Single ${i}?` }));

    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const template = await publishedTemplate(t, f.a.grade.id, {
      title: 'Reading Mock',
      shuffleQuestions: true,
      sections: [
        {
          title: 'Reading',
          // Same chapter for both rules: the ordinary rule never takes passage questions.
          rules: [
            { chapterId: f.a.chapter.id, count: 3 },
            { chapterId: f.a.chapter.id, count: 4 },
          ],
        },
      ],
    });
    const passageRule = template.sections[0]!.rules[1]!;
    await t.prisma.examTemplateQuestionRule.update({
      where: { id: passageRule.id },
      data: { passageSets: 2, questionsPerPassage: 2 },
    });

    // Feasibility report (admin preview).
    const preview = await t
      .call('GET', `/api/v1/admin/exam-templates/${template.id}/preview`, {
        token: manager.token,
      })
      .expect(200);
    const rules = preview.body.sections[0].rules;
    expect(rules[0]).toMatchObject({ requested: 3, available: 3, ok: true, passages: null });
    expect(rules[1]).toMatchObject({
      requested: 4,
      available: 4,
      ok: true,
      passages: { requested: 2, available: 2 },
    });
    expect(rules[1].description).toMatch(/2 passages × 2 questions/);
    expect(preview.body.isValid).toBe(true);

    for (let run = 0; run < 3; run++) {
      const attempt = await t
        .call('POST', `/api/v1/exams/${template.id}/attempts`, {
          token: f.token,
          body: { idempotencyKey: uuid() },
        })
        .expect(200);
      const qs = attempt.body.questions as {
        question: {
          questionId: string;
          passage: { id: string; title: string; body: string } | null;
          passageOrder: number | null;
        };
      }[];
      expect(qs).toHaveLength(7);
      const singleIds = new Set(singles.map((s) => s.question.id));
      expect(qs.filter((q) => singleIds.has(q.question.questionId))).toHaveLength(3);
      const withPassage = qs.flatMap((q, i) => (q.question.passage ? [{ ...q.question, i }] : []));
      expect(withPassage).toHaveLength(4);
      const byPassage = new Map<string, typeof withPassage>();
      for (const q of withPassage)
        byPassage.set(q.passage!.id, [...(byPassage.get(q.passage!.id) ?? []), q]);
      expect(byPassage.size).toBe(2);
      expect(byPassage.has(sets[2]!.passage.id)).toBe(false);
      for (const block of byPassage.values()) {
        expect(block).toHaveLength(2);
        expect(block[1]!.i).toBe(block[0]!.i + 1); // together
        expect(block[0]!.passageOrder!).toBeLessThan(block[1]!.passageOrder!); // in order
        expect(block[0]!.passage!.body).toBe(PASSAGE.body);
      }

      const stored = await t.prisma.examAttempt.findUniqueOrThrow({
        where: { id: attempt.body.id },
      });
      const snapshot = stored.configSnapshot as { passages: { id: string; title: string }[] };
      expect(snapshot.passages.map((p) => p.id).sort()).toEqual([...byPassage.keys()].sort());

      await t
        .call('POST', `/api/v1/exam-attempts/${attempt.body.id}/submit`, {
          token: f.token,
          body: { idempotencyKey: uuid() },
        })
        .expect(200);
      const result = await t
        .call('GET', `/api/v1/exam-attempts/${attempt.body.id}/result`, { token: f.token })
        .expect(200);
      expect(
        result.body.questions.filter((q: { question: { passage: unknown } }) => q.question.passage),
      ).toHaveLength(4);
    }

    // Asking for more passages than exist is reported as a passage shortage.
    await t.prisma.examTemplateQuestionRule.update({
      where: { id: passageRule.id },
      data: { passageSets: 3, questionsPerPassage: 2, count: 6 },
    });
    const short = await t
      .call('GET', `/api/v1/admin/exam-templates/${template.id}/preview`, {
        token: manager.token,
      })
      .expect(200);
    expect(short.body.isValid).toBe(false);
    expect(short.body.sections[0].rules[1]).toMatchObject({
      ok: false,
      passages: { requested: 3, available: 2 },
    });
  }, 120_000);

  it('validates passage-set rules in the template structure', async () => {
    const f = await studentFixture(t);
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const base = '/api/v1/admin/exam-templates';
    const created = await t
      .call('POST', base, {
        token: manager.token,
        body: { title: 'Reading', gradeId: f.a.grade.id, durationMinutes: 20 },
      })
      .expect(201);
    const structure = (rule: Record<string, unknown>) => ({
      sections: [
        { title: 'Reading', rules: [{ chapterId: f.a.chapter.id, marksPerQuestion: 1, ...rule }] },
      ],
    });
    await t
      .call('PUT', `${base}/${created.body.id}/structure`, {
        token: manager.token,
        body: structure({ count: 5, passageSets: 2, questionsPerPassage: 2 }),
      })
      .expect(400);
    await t
      .call('PUT', `${base}/${created.body.id}/structure`, {
        token: manager.token,
        body: structure({ count: 4, passageSets: 2 }),
      })
      .expect(400);
    const ok = await t
      .call('PUT', `${base}/${created.body.id}/structure`, {
        token: manager.token,
        body: structure({ count: 10, passageSets: 2, questionsPerPassage: 5 }),
      })
      .expect(200);
    expect(ok.body.sections[0].rules[0]).toMatchObject({
      count: 10,
      passageSets: 2,
      questionsPerPassage: 5,
    });
    expect(ok.body.totalQuestions).toBe(10);
  });

  it('practice shows the passage and keeps drawn questions of one passage together', async () => {
    const f = await studentFixture(t);
    const { passage } = await passageSet(f.a.topic.id, 3);
    for (let i = 0; i < 3; i++)
      await t.factory.publishedQuestion(f.a.topic.id, { stem: `Single ${i}?` });
    const s = await t
      .call('POST', '/api/v1/practice/sessions', {
        token: f.token,
        body: { mode: 'TOPIC', topicId: f.a.topic.id, questionCount: 6 },
      })
      .expect(201);
    const qs = s.body.questions as {
      question: { passage: { id: string } | null; passageOrder: number | null };
    }[];
    const at = qs.flatMap((q, i) => (q.question.passage?.id === passage.id ? [i] : []));
    expect(at).toHaveLength(3);
    expect(at).toEqual([at[0], at[0]! + 1, at[0]! + 2]);
    expect(at.map((i) => qs[i]!.question.passageOrder)).toEqual([1, 2, 3]);
  });
});
