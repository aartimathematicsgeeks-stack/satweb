import type {
  AnswerRevealDto,
  QuestionAssetDto,
  QuestionOptionDto,
  StudentQuestionDto,
} from '@/shared/types';
import type { AnswerKey } from '@/shared/validation';
import { json, num, type Prisma } from '@/server/db/prisma';
import type { Evaluation } from './answer-evaluator';
import { toPassageDto } from './passage';

/** Prisma include for everything needed to render a question version to a student. */
export const QUESTION_VERSION_INCLUDE = {
  options: { orderBy: { order: 'asc' } },
  assets: { orderBy: { order: 'asc' } },
  question: { select: { id: true, topic: { select: { id: true, title: true } } } },
  passage: { select: { id: true, title: true, body: true, source: true } },
} as const satisfies Prisma.QuestionVersionInclude;

export type QuestionVersionWithRelations = Prisma.QuestionVersionGetPayload<{
  include: typeof QUESTION_VERSION_INCLUDE;
}>;

function mapOption(o: QuestionVersionWithRelations['options'][number]): QuestionOptionDto {
  return { key: o.key, label: o.label, imageUrl: o.imageUrl, side: o.side };
}

function mapAssets(
  v: QuestionVersionWithRelations,
  role: 'STEM' | 'EXPLANATION',
): QuestionAssetDto[] {
  return v.assets
    .filter((a) => a.role === role)
    .map((a) => ({ url: a.url, alt: a.alt, role: a.role }));
}

/**
 * Student-safe projection. NEVER includes answerKey, explanation or hint text.
 * `optionOrder` applies a per-attempt shuffled order (keys keep their identity).
 */
export function toStudentQuestion(
  v: QuestionVersionWithRelations,
  optionOrder?: string[],
): StudentQuestionDto {
  const key = json<AnswerKey>(v.answerKey);
  let options = v.options.map(mapOption);
  if (optionOrder?.length) {
    const pos = new Map(optionOrder.map((k, i) => [k, i]));
    options = [...options].sort((a, b) => (pos.get(a.key) ?? 0) - (pos.get(b.key) ?? 0));
  }
  return {
    questionId: v.questionId,
    versionId: v.id,
    type: v.type,
    format: v.format,
    difficulty: v.difficulty,
    stem: v.stem,
    options,
    assets: mapAssets(v, 'STEM'),
    marks: num(v.marks),
    expectedTimeSec: v.expectedTimeSec,
    hasHint: Boolean(v.hint),
    blankCount: key.type === 'FILL_BLANK' ? key.blanks.length : 0,
    unit: key.type === 'NUMERIC' ? (key.unit ?? null) : null,
    topic: { id: v.question.topic.id, title: v.question.topic.title },
    passage: v.passage ? toPassageDto(v.passage) : null,
    passageOrder: v.passage ? v.passageOrder : null,
  };
}

/** Revealed only after a practice answer or after an exam is submitted. */
export function toReveal(v: QuestionVersionWithRelations, evaluation: Evaluation): AnswerRevealDto {
  return {
    isCorrect: evaluation.isCorrect,
    scoreFraction: evaluation.scoreFraction,
    correctAnswer: json<AnswerKey>(v.answerKey),
    explanation: v.explanation,
    explanationAssets: mapAssets(v, 'EXPLANATION'),
  };
}
