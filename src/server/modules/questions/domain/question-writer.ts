import { ContentStatus, type QuestionSource } from '@/shared/constants';
import type { CreateQuestionInput } from '@/shared/validation';
import { Errors } from '@/server/http/errors';
import { Prisma, type Tx } from '@/server/db/prisma';
import type { QuestionTrap } from '@/shared/mistakes';
import { questionContentHash } from './content-hash';

/**
 * Low-level persistence helpers shared by the admin question API, bulk import,
 * AI generation and the seed script. They accept any transaction client.
 */

/** Versioned content of a question (what lives on QuestionVersion + options + assets). */
export type QuestionContent = Pick<
  CreateQuestionInput,
  | 'type'
  | 'format'
  | 'difficulty'
  | 'stem'
  | 'options'
  | 'answerKey'
  | 'explanation'
  | 'hint'
  | 'marks'
  | 'expectedTimeSec'
  | 'learningObjective'
  | 'assets'
  | 'passageId'
  | 'passageOrder'
>;

export interface CreateQuestionOptions {
  createdById: string | null;
  /** DRAFT for everything authored through the API; seeds may create PUBLISHED content directly. */
  status?: ContentStatus;
  externalId?: string | null;
  changeNote?: string | null;
}

/** Verifies topic, concept, examination and passage references. Throws VALIDATION_FAILED. */
export async function assertQuestionRefs(
  db: Tx,
  input: {
    topicId: string;
    conceptId?: string | null;
    examinationIds?: string[];
    passageId?: string | null;
    passageOrder?: number | null;
  },
): Promise<void> {
  const topic = await db.topic.findUnique({ where: { id: input.topicId }, select: { id: true } });
  if (!topic)
    throw Errors.validation('Topic does not exist', [
      { path: 'topicId', message: 'Unknown topic' },
    ]);
  if (input.conceptId) {
    const concept = await db.concept.findUnique({
      where: { id: input.conceptId },
      select: { topicId: true },
    });
    if (!concept || concept.topicId !== input.topicId)
      throw Errors.validation('Concept does not belong to the topic', [
        { path: 'conceptId', message: 'Concept must belong to the selected topic' },
      ]);
  }
  const examIds = [...new Set(input.examinationIds ?? [])];
  if (examIds.length) {
    const count = await db.examination.count({ where: { id: { in: examIds } } });
    if (count !== examIds.length)
      throw Errors.validation('One or more examinations do not exist', [
        { path: 'examinationIds', message: 'Unknown examination' },
      ]);
  }
  if (input.passageOrder != null && !input.passageId)
    throw Errors.validation('A passage position needs a passage', [
      { path: 'passageOrder', message: 'Choose a passage or clear the position' },
    ]);
  if (input.passageId) {
    const passage = await db.passage.findUnique({
      where: { id: input.passageId },
      select: { id: true },
    });
    if (!passage)
      throw Errors.validation('Passage does not exist', [
        { path: 'passageId', message: 'Unknown passage' },
      ]);
  }
}

/** Questions of different passages may share a stem ("What is the main idea?"), so the passage counts. */
export function contentHashOf(
  c: Pick<QuestionContent, 'stem' | 'options' | 'answerKey'> & { passageId?: string | null },
): string {
  return questionContentHash({
    stem: c.stem,
    options: c.options,
    answerKey: c.answerKey,
    passageId: c.passageId ?? null,
  });
}

/** Nested create payload for options + assets of a version. */
export function versionChildren(c: QuestionContent) {
  return {
    options: {
      create: c.options.map((o, i) => ({
        key: o.key,
        label: o.label,
        imageUrl: o.imageUrl ?? null,
        side: o.side ?? null,
        order: i,
      })),
    },
    assets: {
      create: c.assets.map((a, i) => ({
        assetId: a.assetId ?? null,
        url: a.url,
        alt: a.alt,
        role: a.role,
        order: i,
      })),
    },
  };
}

/**
 * Wrong-answer diagnoses (Mistake Detective) carried into an edited version: a trap survives only
 * while its option text is unchanged and it is still a wrong answer; numeric traps survive while
 * the question stays numeric and the trap value is still wrong.
 */
export function carryTraps(
  prev: { traps: unknown; options: { key: string; label: string }[] },
  next: QuestionContent,
): Prisma.InputJsonValue | typeof Prisma.DbNull {
  if (!Array.isArray(prev.traps)) return Prisma.DbNull;
  const before = new Map(prev.options.map((o) => [o.key, o.label.trim()]));
  const after = new Map(next.options.map((o) => [o.key, o.label.trim()]));
  const key = next.answerKey;
  const kept = (prev.traps as QuestionTrap[]).filter((t) => {
    if (t.key !== undefined)
      return (
        key.type === 'SINGLE_CHOICE' &&
        key.correct !== t.key &&
        after.has(t.key) &&
        after.get(t.key) === before.get(t.key)
      );
    if (t.value !== undefined)
      return key.type === 'NUMERIC' && Math.abs(key.value - t.value) > (key.tolerance ?? 0);
    return false;
  });
  return kept.length ? (kept as unknown as Prisma.InputJsonValue) : Prisma.DbNull;
}

/** Scalar columns of a QuestionVersion. */
export function versionScalars(c: QuestionContent) {
  return {
    type: c.type,
    format: c.format,
    difficulty: c.difficulty,
    stem: c.stem,
    answerKey: c.answerKey as Prisma.InputJsonValue,
    explanation: c.explanation,
    hint: c.hint?.trim() ? c.hint.trim() : null,
    marks: c.marks,
    expectedTimeSec: c.expectedTimeSec,
    learningObjective: c.learningObjective?.trim() ? c.learningObjective.trim() : null,
    passageId: c.passageId ?? null,
    passageOrder: c.passageId ? (c.passageOrder ?? null) : null,
  };
}

/**
 * Creates a Question with version 1. Callers must have validated the input with
 * createQuestionSchema/importedQuestionSchema (+ checkQuestionConsistency) and assertQuestionRefs.
 * Returns the new question id.
 */
export async function createQuestionRecord(
  db: Tx,
  input: QuestionContent & {
    topicId: string;
    conceptId?: string | null;
    source: QuestionSource;
    sourceReference?: string | null;
    tags: string[];
    examinationIds: string[];
  },
  opts: CreateQuestionOptions,
): Promise<string> {
  const status = opts.status ?? ContentStatus.DRAFT;
  const tags = [...new Set(input.tags.map((t) => t.trim().toLowerCase()).filter(Boolean))];
  const question = await db.question.create({
    data: {
      topicId: input.topicId,
      conceptId: input.conceptId ?? null,
      type: input.type,
      format: input.format,
      difficulty: input.difficulty,
      status,
      source: input.source,
      sourceReference: input.sourceReference ?? null,
      currentVersion: 1,
      contentHash: contentHashOf(input),
      externalId: opts.externalId ?? null,
      createdById: opts.createdById,
      tags: { create: tags.map((tag) => ({ tag })) },
      examinations: {
        create: [...new Set(input.examinationIds)].map((examinationId) => ({ examinationId })),
      },
      versions: {
        create: {
          version: 1,
          status,
          ...versionScalars(input),
          changeNote: opts.changeNote ?? null,
          createdById: opts.createdById,
          ...versionChildren(input),
        },
      },
    },
    select: { id: true, versions: { select: { id: true } } },
  });
  if (status === ContentStatus.PUBLISHED) {
    await db.question.update({
      where: { id: question.id },
      data: { publishedVersionId: question.versions[0]!.id },
    });
  }
  return question.id;
}
