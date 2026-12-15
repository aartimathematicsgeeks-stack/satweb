import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { SAT_SECTIONS, SAT_TOTALS } from '@/shared/sat';
import { CURRICULUM, seedAcademics } from '../../prisma/seed/academics';
import { seedContent } from '../../prisma/seed/content';
import { seedExams } from '../../prisma/seed/exams';
import { ACHIEVEMENTS, seedGamification } from '../../prisma/seed/gamification';
import { SAT_CONTENT } from '../../prisma/seed/sat';
import type { PrismaClient } from '@/server/db/generated/client';
import { createTestApp, type TestApp } from './harness';
import { uuid } from './fixtures';

type AttemptState = {
  sections: { id: string; title: string }[];
  questions: { sectionId: string; marks: number; question: { questionId: string; type: string } }[];
};

const TEMPLATES = [
  'SAT Diagnostic',
  'SAT Practice Test 1',
  'SAT Practice Test 2',
  'SAT Practice Test 3',
  'Reading and Writing section test',
  'Math section test',
  'Reading and Writing module drill',
  'Reading and Writing module drill: harder',
  'Math module drill',
  'Math module drill: harder',
].sort();

describe('SAT seeds', () => {
  let t: TestApp;
  const logs: string[] = [];
  const log = (s: string) => logs.push(s);
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(async () => {
    await t.reset();
    logs.length = 0;
  });
  const db = () => t.prisma as unknown as PrismaClient;

  it('skips mock tests gracefully when academics/content are not seeded', async () => {
    await seedExams(db(), log);
    expect(logs.join('\n')).toMatch(/skipped/);
    expect(await t.prisma.examTemplate.count()).toBe(0);
  });

  it('seeds every skill, question and lesson once, then nothing on a second run', async () => {
    await seedAcademics(db(), log);
    await seedContent(db(), log);
    const items = SAT_CONTENT.flatMap((s) =>
      s.domains.flatMap((d) => d.skills.flatMap((k) => k.items)),
    );
    const skills = CURRICULUM.flatMap((g) => g.chapters.flatMap((c) => c.topics));
    expect(await t.prisma.topic.count()).toBe(skills.length);
    expect(await t.prisma.question.count({ where: { status: 'PUBLISHED' } })).toBe(items.length);
    expect(await t.prisma.lesson.count({ where: { status: 'PUBLISHED' } })).toBe(skills.length);
    // Reading and Writing stems carry their text above a divider line.
    const rw = await t.prisma.question.findFirstOrThrow({
      where: { externalId: { startsWith: 'seed:sat:rw:' } },
      include: { publishedVersion: true },
    });
    expect(rw.publishedVersion!.stem).toMatch(/\n\s*---\s*\n/);

    logs.length = 0;
    await seedContent(db(), log);
    expect(logs.join('\n')).toMatch(/questions created 0/);
    expect(logs.join('\n')).toMatch(/lessons created 0/);
    expect(logs.join('\n')).toMatch(/republished as a new version: 0/);

    // A seed correction (here: the stored text drifts from the seed) adds a new published
    // version; the old one stays for past attempts. Admin-edited questions are left alone.
    const [fixed, edited] = await t.prisma.question.findMany({
      where: { externalId: { startsWith: 'seed:sat:math:' } },
      orderBy: { externalId: 'asc' },
      take: 2,
      include: { publishedVersion: true },
    });
    for (const q of [fixed!, edited!])
      await t.prisma.questionVersion.update({
        where: { id: q.publishedVersionId! },
        data: { explanation: 'Outdated explanation.' },
      });
    const staff = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    await t.prisma.questionVersion.update({
      where: { id: edited!.publishedVersionId! },
      data: { createdById: staff.user.id },
    });
    logs.length = 0;
    await seedContent(db(), log);
    expect(logs.join('\n')).toMatch(/republished as a new version: 1/);
    const after = await t.prisma.question.findUniqueOrThrow({
      where: { id: fixed!.id },
      include: { publishedVersion: true, versions: true },
    });
    expect(after.currentVersion).toBe(2);
    expect(after.versions).toHaveLength(2);
    expect(after.publishedVersion!.explanation).toBe(fixed!.publishedVersion!.explanation);
    expect(after.publishedVersion!.status).toBe('PUBLISHED');
    const untouched = await t.prisma.question.findUniqueOrThrow({
      where: { id: edited!.id },
      include: { publishedVersion: true },
    });
    expect(untouched.currentVersion).toBe(1);
    expect(untouched.publishedVersion!.explanation).toBe('Outdated explanation.');

    logs.length = 0;
    await seedContent(db(), log);
    expect(logs.join('\n')).toMatch(/republished as a new version: 0/);
  }, 600_000);

  it('builds valid mock tests in the Digital SAT format', async () => {
    await seedAcademics(db(), log);
    await seedContent(db(), log);
    await seedExams(db(), log);
    await seedExams(db(), log); // idempotent
    const published = await t.prisma.examTemplate.findMany({ where: { status: 'PUBLISHED' } });
    expect(published.map((x) => x.title).sort()).toEqual(TEMPLATES);
    expect(
      published
        .filter((x) => x.isFree)
        .map((x) => x.title)
        .sort(),
    ).toEqual(['SAT Diagnostic', 'SAT Practice Test 1']);

    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    for (const tpl of published) {
      const preview = await t
        .call('GET', `/api/v1/admin/exam-templates/${tpl.id}/preview`, { token: admin.token })
        .expect(200);
      expect({ title: tpl.title, valid: preview.body.isValid }).toEqual({
        title: tpl.title,
        valid: true,
      });
    }

    // End to end: a student starts the full-length test.
    const parent = await t.factory.parent();
    const a = await t.factory.academics({ gradeLevel: 1 });
    const { token } = await t.factory.student(parent.user.parentProfile!.id, parent.user.id, a);
    const tpl = published.find((x) => x.title === 'SAT Practice Test 1')!;
    const detail = (await t.call('GET', `/api/v1/exams/${tpl.id}`, { token }).expect(200)).body;
    expect(detail).toMatchObject({
      totalQuestions: SAT_TOTALS.questions,
      durationMinutes: SAT_TOTALS.minutes,
      hasNegativeMarking: false,
    });
    const attempt = (
      await t
        .call('POST', `/api/v1/exams/${tpl.id}/attempts`, {
          token,
          body: { idempotencyKey: uuid() },
        })
        .expect(200)
    ).body as AttemptState;
    const rw = SAT_SECTIONS.RW;
    const math = SAT_SECTIONS.MATH;
    expect(attempt.sections.map((s) => s.title)).toEqual([
      `${rw.name}: Module 1`,
      `${rw.name}: Module 2`,
      `${math.name}: Module 1`,
      `${math.name}: Module 2`,
    ]);
    const sizes = attempt.sections.map(
      (s) => attempt.questions.filter((q) => q.sectionId === s.id).length,
    );
    expect(sizes).toEqual([
      rw.questionsPerModule,
      rw.questionsPerModule,
      math.questionsPerModule,
      math.questionsPerModule,
    ]);
    expect(new Set(attempt.questions.map((q) => q.question.questionId)).size).toBe(
      SAT_TOTALS.questions,
    );
    expect(attempt.questions.every((q) => q.marks === 1)).toBe(true);
  }, 900_000);

  it('seeds achievements idempotently', async () => {
    await seedGamification(db(), log);
    await seedGamification(db(), log);
    expect(await t.prisma.achievement.count()).toBe(ACHIEVEMENTS.length);
  });
});
