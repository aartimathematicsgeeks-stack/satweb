/** Shared fixtures (lessons, question versions, exam templates) layered on top of harness.ts. */
import type { Difficulty, LessonSectionKind, QuestionType } from '@/shared/constants';
import type { AnswerKey, LessonBlock, QuestionOptionInput } from '@/shared/validation';
import { randomUUID } from 'node:crypto';
import type { TestApp } from './harness';

export const uuid = () => randomUUID();

export async function studentFixture(
  t: TestApp,
  opts: { gradeLevel?: number; parentName?: string } = {},
) {
  const parent = await t.factory.parent({ name: opts.parentName ?? 'Parent' });
  const a = await t.factory.academics({ gradeLevel: opts.gradeLevel });
  const { student, token } = await t.factory.student(
    parent.user.parentProfile!.id,
    parent.user.id,
    a,
  );
  return { parent, a, student, token };
}

export interface SectionSpec {
  id?: string;
  kind?: LessonSectionKind;
  title?: string;
  blocks?: LessonBlock[];
}

/** Creates a lesson with a published snapshot (the only thing students are served). */
export async function publishedLesson(
  t: TestApp,
  chapterId: string,
  opts: {
    title?: string;
    order?: number;
    topicId?: string | null;
    sections?: SectionSpec[];
    status?: 'PUBLISHED' | 'ARCHIVED' | 'DRAFT';
    snapshot?: boolean;
  } = {},
) {
  const sections = (opts.sections ?? [{}, {}]).map((s, i) => ({
    id: s.id ?? uuid(),
    kind: s.kind ?? 'CONCEPT',
    title: s.title ?? `Part ${i + 1}`,
    order: i,
    blocks: s.blocks ?? [{ type: 'paragraph', text: `Content ${i + 1}` }],
  }));
  const title = opts.title ?? 'Understanding Fractions';
  const lesson = await t.prisma.lesson.create({
    data: {
      chapterId,
      topicId: opts.topicId ?? null,
      title,
      order: opts.order ?? 0,
      status: opts.status ?? 'PUBLISHED',
      publishedAt: new Date(),
      publishedSnapshot:
        opts.snapshot === false
          ? undefined
          : {
              title,
              summary: 'A friendly intro',
              objectives: ['Learn'],
              estimatedMinutes: 10,
              sections,
            },
    },
  });
  return { lesson, sections };
}

/** Adds a NEW published version to an existing question (simulates a content edit + republish). */
export async function publishNewVersion(
  t: TestApp,
  questionId: string,
  answerKey: AnswerKey,
  stem = 'Edited stem',
) {
  const q = await t.prisma.question.findUniqueOrThrow({
    where: { id: questionId },
    include: { publishedVersion: { include: { options: true } } },
  });
  const prev = q.publishedVersion!;
  const v = await t.prisma.questionVersion.create({
    data: {
      questionId,
      version: q.currentVersion + 1,
      status: 'PUBLISHED',
      type: prev.type,
      difficulty: prev.difficulty,
      stem,
      answerKey: answerKey as object,
      explanation: 'New explanation',
      marks: prev.marks,
      options: {
        create: prev.options.map((o) => ({
          key: o.key,
          label: o.label,
          side: o.side,
          order: o.order,
        })),
      },
    },
  });
  await t.prisma.question.update({
    where: { id: questionId },
    data: { publishedVersionId: v.id, currentVersion: q.currentVersion + 1 },
  });
  return v;
}

export interface RuleSpecInput {
  chapterId?: string | null;
  topicId?: string | null;
  questionId?: string | null;
  difficulty?: Difficulty | null;
  questionType?: QuestionType | null;
  count: number;
  marks?: number;
  negative?: number;
}

/** Creates a PUBLISHED exam template directly in the DB. */
export async function publishedTemplate(
  t: TestApp,
  gradeId: string,
  opts: {
    title?: string;
    durationMinutes?: number;
    pausePolicy?: 'NONE' | 'ALLOW_PAUSE';
    maxPauses?: number;
    shuffleQuestions?: boolean;
    shuffleOptions?: boolean;
    maxAttempts?: number | null;
    isFree?: boolean;
    sections: { title?: string; subjectId?: string | null; rules: RuleSpecInput[] }[];
  },
) {
  return t.prisma.examTemplate.create({
    data: {
      title: opts.title ?? 'Mock Test',
      gradeId,
      durationSec: (opts.durationMinutes ?? 30) * 60,
      pausePolicy: opts.pausePolicy ?? 'NONE',
      maxPauses: opts.maxPauses ?? 0,
      shuffleQuestions: opts.shuffleQuestions ?? false,
      shuffleOptions: opts.shuffleOptions ?? false,
      maxAttempts: opts.maxAttempts ?? null,
      isFree: opts.isFree ?? true,
      status: 'PUBLISHED',
      publishedAt: new Date(),
      sections: {
        create: opts.sections.map((s, si) => ({
          title: s.title ?? `Section ${si + 1}`,
          subjectId: s.subjectId ?? null,
          order: si,
          rules: {
            create: s.rules.map((r, ri) => ({
              chapterId: r.chapterId ?? null,
              topicId: r.topicId ?? null,
              questionId: r.questionId ?? null,
              difficulty: r.difficulty ?? null,
              questionType: r.questionType ?? null,
              count: r.count,
              marksPerQuestion: r.marks ?? 1,
              negativeMarksPerQuestion: r.negative ?? 0,
              order: ri,
            })),
          },
        })),
      },
    },
    include: { sections: { include: { rules: true } } },
  });
}

export const MS_OPTIONS: QuestionOptionInput[] = [
  { key: 'A', label: '2' },
  { key: 'B', label: '3' },
  { key: 'C', label: '4' },
  { key: 'D', label: '5' },
];
