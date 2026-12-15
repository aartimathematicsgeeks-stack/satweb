/**
 * SAT content: a PUBLISHED lesson for every skill and PUBLISHED questions for every skill, loaded
 * from prisma/seed/sat/*.ts (original SATGenius content in the style of the Digital SAT).
 *
 * - Every question is validated with the shared createQuestionSchema, and its answer key is checked
 *   with the production answer evaluator before it is written.
 * - Reading and Writing items store their short text at the top of the stem, followed by a "---"
 *   divider line and the question (see splitPassageStem): the question view shows them side by side.
 * - Idempotent: questions are keyed by externalId (`seed:sat:<section>:<domain>:<skill>:<id>`) and
 *   lessons by (chapterId, title). Published versions are never changed in place: when the seed
 *   text of a question differs from its live version (a content correction), a NEW published version
 *   is added and past attempts keep the version they saw. Questions touched in the admin (any
 *   version or draft written by a person) are left alone. Lessons are insert-only. Safe to run
 *   against production (see scripts/sync-content.ts).
 */
import type { LessonSectionKind } from '@/shared/constants';
import {
  createQuestionSchema,
  lessonSectionInputSchema,
  type AnswerKey,
  type CreateQuestionInput,
  type LessonBlock,
  type LessonSectionInput,
  type QuestionResponse,
} from '@/shared/validation';
import { PASSAGE_SEPARATOR } from '../../src/features/content/math-markup';
import { Prisma, type PrismaClient } from '../../src/server/db/generated/client';
import type { QuestionTrap } from '../../src/shared/mistakes';
import { ONE_QUESTION_INTRO } from '../../src/server/modules/learn/domain/knowledge-check';
import { evaluateAnswer } from '../../src/server/modules/questions/domain/answer-evaluator';
import {
  contentHashOf,
  createQuestionRecord,
  versionChildren,
  versionScalars,
} from '../../src/server/modules/questions/domain/question-writer';
import { SAT_LEVEL } from './academics';
import { SAT_CONTENT } from './sat';
import type { SatDomain, SatItem, SatLesson, SatSectionCode, SatSkill } from './sat/types';

const KEYS = ['A', 'B', 'C', 'D'] as const;
/** Seconds per question on the real test: 32 min / 27 (RW), 35 min / 22 (Math). */
const EXPECTED_SEC: Record<SatSectionCode, number> = { RW: 71, MATH: 95 };

export function externalIdFor(
  section: SatSectionCode,
  domain: string,
  skill: string,
  id: string,
): string {
  return `seed:sat:${section.toLowerCase()}:${domain}:${skill}:${id}`;
}

function correctResponse(key: AnswerKey): QuestionResponse {
  switch (key.type) {
    case 'SINGLE_CHOICE':
      return { type: key.type, optionKey: key.correct };
    case 'NUMERIC':
      return { type: key.type, value: String(key.value) };
    default:
      throw new Error(`Unexpected answer key type ${key.type}`);
  }
}

/** Builds and validates one question input. Throws on any inconsistency. */
export function satQuestionInput(
  section: SatSectionCode,
  domain: SatDomain,
  skill: SatSkill,
  item: SatItem,
  topicId: string,
): CreateQuestionInput {
  const where = externalIdFor(section, domain.slug, skill.slug, item.id);
  const stem = item.passage
    ? section === 'RW'
      ? `${item.passage.trim()}${PASSAGE_SEPARATOR}${item.stem.trim()}`
      : `${item.passage.trim()}\n\n${item.stem.trim()}`
    : item.stem.trim();
  const base = {
    format: item.figure ? 'DIAGRAM' : 'TEXT',
    assets: item.figure
      ? [
          {
            url: `/figures/sat/${domain.slug}/${item.figure.file}`,
            alt: item.figure.alt.trim(),
            role: 'STEM',
          },
        ]
      : [],
    topicId,
    difficulty: item.difficulty,
    stem,
    explanation: item.explanation,
    hint: item.hint,
    marks: 1,
    expectedTimeSec: EXPECTED_SEC[section],
    learningObjective: skill.title,
    source: 'ORIGINAL',
    tags: ['sat', section.toLowerCase(), domain.slug, skill.slug],
    examinationIds: [],
  };
  const raw = item.spr
    ? {
        ...base,
        type: 'NUMERIC',
        options: [],
        answerKey: { type: 'NUMERIC', value: item.spr.value, tolerance: item.spr.tolerance ?? 0 },
      }
    : {
        ...base,
        type: 'SINGLE_CHOICE',
        options: (item.choices ?? []).map((label, i) => ({ key: KEYS[i]!, label })),
        answerKey: {
          type: 'SINGLE_CHOICE',
          correct: item.correct === undefined ? undefined : KEYS[item.correct],
        },
      };
  const parsed = createQuestionSchema.safeParse(raw);
  if (!parsed.success) throw new Error(`${where}: invalid question: ${parsed.error.message}`);
  const evaluation = evaluateAnswer(parsed.data.answerKey, correctResponse(parsed.data.answerKey));
  if (!evaluation.isCorrect) throw new Error(`${where}: answer key rejects its own answer`);
  if (item.spr) {
    // Every number in the displayed answer ("7.875 (or 63/8)") must be accepted.
    for (const token of item.spr.display.match(/-?\d+(?:\.\d+)?(?:\/\d+)?/g) ?? []) {
      const shown = evaluateAnswer(parsed.data.answerKey, { type: 'NUMERIC', value: token });
      if (!shown.isCorrect)
        throw new Error(`${where}: "${token}" in the displayed answer is not accepted`);
    }
  }
  return parsed.data;
}

// ---------------------------------------------------------------------------------------- lessons
export function satLessonSections(
  spec: SatLesson,
  knowledgeCheckQuestionId: string | null,
): LessonSectionInput[] {
  const s = (kind: LessonSectionKind, title: string, blocks: LessonBlock[]) =>
    lessonSectionInputSchema.parse({ kind, title, blocks });
  const conceptBlocks: LessonBlock[] = [
    { type: 'heading', text: spec.concept.heading },
    ...spec.concept.paragraphs.map((text): LessonBlock => ({ type: 'paragraph', text })),
  ];
  if (spec.concept.math) conceptBlocks.push({ type: 'math', latex: spec.concept.math });
  if (spec.concept.table) conceptBlocks.push({ type: 'table', ...spec.concept.table });
  if (spec.concept.list)
    conceptBlocks.push({ type: 'list', ordered: false, items: spec.concept.list });
  conceptBlocks.push({ type: 'callout', variant: 'tip', text: spec.concept.tip });

  const exampleBlocks: LessonBlock[] = [
    { type: 'example', ...spec.example },
    { type: 'divider' },
    { type: 'reveal', ...spec.reveal },
  ];
  if (spec.warning) exampleBlocks.push({ type: 'callout', variant: 'warning', text: spec.warning });

  const sections = [
    s('INTRODUCTION', 'Start here', [
      { type: 'paragraph', text: spec.intro },
      { type: 'callout', variant: 'tip', text: spec.testTip },
    ]),
    s('OBJECTIVES', 'What you will learn', [
      { type: 'list', ordered: false, items: spec.objectives },
    ]),
    s('CONCEPT', spec.concept.heading, conceptBlocks),
    s('WORKED_EXAMPLE', 'Worked example', exampleBlocks),
  ];
  if (knowledgeCheckQuestionId)
    sections.push(
      s('KNOWLEDGE_CHECK', 'Check your understanding', [
        { type: 'paragraph', text: ONE_QUESTION_INTRO },
        { type: 'question', questionId: knowledgeCheckQuestionId },
      ]),
    );
  sections.push(
    s('SUMMARY', 'Recap', [
      { type: 'list', ordered: true, items: spec.recap },
      { type: 'callout', variant: 'remember', text: spec.remember },
    ]),
  );
  return sections;
}

/** Creates one PUBLISHED lesson unless the chapter already has a lesson with this title. */
async function seedLesson(
  prisma: PrismaClient,
  chapterId: string,
  topicId: string,
  spec: SatLesson,
  order: number,
  knowledgeCheckQuestionId: string | null,
): Promise<boolean> {
  const existing = await prisma.lesson.findFirst({
    where: { chapterId, title: spec.title },
    select: { id: true },
  });
  if (existing) return false;
  const sections = satLessonSections(spec, knowledgeCheckQuestionId);
  await prisma.$transaction(
    async (tx) => {
      const lesson = await tx.lesson.create({
        data: {
          chapterId,
          topicId,
          title: spec.title,
          summary: spec.summary,
          objectives: spec.objectives,
          estimatedMinutes: spec.minutes,
          order,
          status: 'PUBLISHED',
          version: 1,
          publishedAt: new Date(),
        },
      });
      const snapshotSections: {
        id: string;
        kind: LessonSectionKind;
        title: string;
        order: number;
        blocks: LessonBlock[];
      }[] = [];
      for (const [i, sec] of sections.entries()) {
        const row = await tx.lessonSection.create({
          data: {
            lessonId: lesson.id,
            kind: sec.kind,
            title: sec.title,
            order: i,
            blocks: sec.blocks as Prisma.InputJsonValue,
          },
        });
        snapshotSections.push({
          id: row.id,
          kind: sec.kind,
          title: sec.title,
          order: i,
          blocks: sec.blocks,
        });
      }
      await tx.lesson.update({
        where: { id: lesson.id },
        data: {
          publishedSnapshot: {
            title: spec.title,
            summary: spec.summary,
            objectives: spec.objectives,
            estimatedMinutes: spec.minutes,
            sections: snapshotSections,
          },
        },
      });
    },
    { maxWait: 30_000, timeout: 60_000 },
  );
  return true;
}

/** Mistake Detective data for an item: one trap per wrong option, or common wrong numbers. */
export function satTraps(item: SatItem): QuestionTrap[] | null {
  const traps: QuestionTrap[] = [];
  for (const [i, t] of Object.entries(item.traps ?? {}))
    if (t) traps.push({ key: KEYS[Number(i)], type: t.type, why: t.why.trim() });
  for (const t of item.sprTraps ?? [])
    traps.push({ value: t.value, type: t.type, why: t.why.trim() });
  return traps.length ? traps : null;
}

const LIVE_VERSION_SELECT = {
  id: true,
  version: true,
  createdById: true,
  type: true,
  format: true,
  difficulty: true,
  stem: true,
  answerKey: true,
  explanation: true,
  hint: true,
  traps: true,
  options: { select: { key: true, label: true }, orderBy: { order: 'asc' } },
  assets: { select: { url: true, alt: true }, orderBy: { order: 'asc' } },
} satisfies Prisma.QuestionVersionSelect;

type LiveVersion = Prisma.QuestionVersionGetPayload<{ select: typeof LIVE_VERSION_SELECT }>;

/** Canonical JSON of the parts of a version a seed correction can change. */
function versionFingerprint(v: {
  type: string;
  format: string;
  difficulty: string;
  stem: string;
  answerKey: unknown;
  explanation: string;
  hint: string | null;
  traps: unknown;
  options: { key: string; label: string }[];
  assets: { url: string; alt: string }[];
}): string {
  const key = v.answerKey as Record<string, unknown>;
  return JSON.stringify([
    v.type,
    v.format,
    v.difficulty,
    v.stem,
    key.type,
    key.correct ?? null,
    key.value ?? null,
    key.tolerance ?? 0,
    v.explanation,
    v.hint ?? null,
    Array.isArray(v.traps)
      ? (v.traps as QuestionTrap[]).map((t) => [t.key ?? null, t.value ?? null, t.type, t.why])
      : null,
    v.options.map((o) => [o.key, o.label]),
    v.assets.map((a) => [a.url, a.alt]),
  ]);
}

/** True when the seed content of an item differs from the live version of its question. */
export function seedDiffers(
  input: CreateQuestionInput,
  traps: QuestionTrap[] | null,
  live: LiveVersion,
) {
  const scalars = versionScalars(input);
  const next = versionFingerprint({
    ...scalars,
    traps,
    options: input.options.map((o) => ({ key: o.key, label: o.label })),
    assets: input.assets.map((a) => ({ url: a.url, alt: a.alt })),
  });
  return next !== versionFingerprint(live);
}

// ---------------------------------------------------------------------------------------- seeding
export async function seedContent(prisma: PrismaClient, log: (s: string) => void) {
  const grade = await prisma.grade.findUniqueOrThrow({ where: { level: SAT_LEVEL } });
  let created = 0;
  let present = 0;
  let lessonsCreated = 0;
  let trapsFilled = 0;
  let corrected = 0;
  const bySection: Record<string, { mc: number; spr: number }> = {};

  for (const { section, domains } of SAT_CONTENT) {
    const subject = await prisma.subject.findUniqueOrThrow({ where: { code: section } });
    const counts = (bySection[section] ??= { mc: 0, spr: 0 });
    for (const domain of domains) {
      const chapter = await prisma.chapter.findUniqueOrThrow({
        where: {
          subjectId_gradeId_slug: { subjectId: subject.id, gradeId: grade.id, slug: domain.slug },
        },
      });
      for (const [si, skill] of domain.skills.entries()) {
        const topic = await prisma.topic.findUniqueOrThrow({
          where: { chapterId_slug: { chapterId: chapter.id, slug: skill.slug } },
        });
        const prefix = externalIdFor(section, domain.slug, skill.slug, '');
        const inputs = skill.items.map((item) => ({
          item,
          externalId: externalIdFor(section, domain.slug, skill.slug, item.id),
          input: satQuestionInput(section, domain, skill, item, topic.id),
        }));
        const existing = await prisma.question.findMany({
          where: { externalId: { startsWith: prefix } },
          select: {
            externalId: true,
            id: true,
            status: true,
            archivedAt: true,
            createdById: true,
            currentVersion: true,
            versions: { select: { createdById: true } },
            publishedVersion: { select: LIVE_VERSION_SELECT },
          },
        });
        const ids = new Map(existing.map((e) => [e.externalId!, e.id]));
        const rows = new Map(existing.map((e) => [e.externalId!, e]));
        await prisma.$transaction(
          async (tx) => {
            for (const q of inputs) {
              if (q.item.spr) counts.spr++;
              else counts.mc++;
              let id = ids.get(q.externalId);
              const row = rows.get(q.externalId);
              if (id) {
                present++;
                // Content correction: only for questions nobody has touched in the admin (seed
                // authored, live, no newer draft), and only when the seed text really changed.
                const live = row?.publishedVersion;
                const traps = satTraps(q.item);
                if (
                  row &&
                  live &&
                  row.status === 'PUBLISHED' &&
                  !row.archivedAt &&
                  row.createdById === null &&
                  row.versions.every((v) => v.createdById === null) &&
                  live.version === row.currentVersion &&
                  seedDiffers(q.input, traps, live)
                ) {
                  const version = live.version + 1;
                  const v = await tx.questionVersion.create({
                    data: {
                      questionId: id,
                      version,
                      status: 'PUBLISHED',
                      ...versionScalars(q.input),
                      traps: traps ? (traps as unknown as Prisma.InputJsonValue) : Prisma.DbNull,
                      changeNote: 'Content correction (seed sync)',
                      createdById: null,
                      ...versionChildren(q.input),
                    },
                    select: { id: true },
                  });
                  await tx.question.update({
                    where: { id },
                    data: {
                      currentVersion: version,
                      publishedVersionId: v.id,
                      contentHash: contentHashOf(q.input),
                      type: q.input.type,
                      format: q.input.format,
                      difficulty: q.input.difficulty,
                    },
                  });
                  corrected++;
                }
              } else {
                id = await createQuestionRecord(tx, q.input, {
                  createdById: null,
                  status: 'PUBLISHED',
                  externalId: q.externalId,
                });
                ids.set(q.externalId, id);
                created++;
              }
              // Traps explain wrong answers and never change grading, so they are filled in
              // wherever a version has none yet (existing rows included).
              const traps = satTraps(q.item);
              if (traps)
                trapsFilled += (
                  await tx.questionVersion.updateMany({
                    where: { questionId: id, traps: { equals: Prisma.DbNull } },
                    data: { traps: traps as unknown as Prisma.InputJsonValue },
                  })
                ).count;
            }
          },
          { maxWait: 30_000, timeout: 120_000 },
        );
        // Knowledge check: the first MEDIUM multiple-choice item (else the first multiple-choice).
        const check =
          inputs.find((q) => !q.item.spr && q.item.difficulty === 'MEDIUM') ??
          inputs.find((q) => !q.item.spr);
        if (
          await seedLesson(
            prisma,
            chapter.id,
            topic.id,
            skill.lesson,
            si + 1,
            check ? (ids.get(check.externalId) ?? null) : null,
          )
        )
          lessonsCreated++;
      }
    }
  }
  log(`content: questions created ${created}, already present ${present}`);
  log(`content: corrected questions republished as a new version: ${corrected}`);
  for (const [section, c] of Object.entries(bySection))
    log(`content: ${section} ${c.mc} multiple choice, ${c.spr} student-produced response`);
  log(`content: wrong-answer diagnoses added to ${trapsFilled} question versions`);
  log(
    `content: lessons created ${lessonsCreated} (one per skill; existing lessons left unchanged)`,
  );
}
