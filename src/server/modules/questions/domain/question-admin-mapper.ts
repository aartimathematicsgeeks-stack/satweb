import type { ContentStatus } from '@/shared/constants';
import type { AdminQuestionListItem, QuestionVersionDto } from '@/shared/types';
import type { AnswerKey } from '@/shared/validation';
import { json, num, type Prisma } from '@/server/db/prisma';
import { toPassageDto } from './passage';

/** Everything the admin list/detail DTOs need from a Question row. */
export const ADMIN_QUESTION_INCLUDE = {
  topic: {
    select: {
      id: true,
      title: true,
      chapter: {
        select: {
          id: true,
          title: true,
          subject: { select: { id: true, name: true } },
          grade: { select: { id: true, level: true } },
        },
      },
    },
  },
  publishedVersion: { select: { version: true } },
  tags: { select: { tag: true }, orderBy: { tag: 'asc' } },
  examinations: { select: { examinationId: true } },
} as const satisfies Prisma.QuestionInclude;

export type AdminQuestionRow = Prisma.QuestionGetPayload<{
  include: typeof ADMIN_QUESTION_INCLUDE;
}>;

export const ADMIN_VERSION_INCLUDE = {
  options: { orderBy: { order: 'asc' } },
  assets: { orderBy: { order: 'asc' } },
  createdBy: { select: { id: true, name: true } },
  passage: { select: { id: true, title: true, body: true, source: true } },
} as const satisfies Prisma.QuestionVersionInclude;

export type AdminVersionRow = Prisma.QuestionVersionGetPayload<{
  include: typeof ADMIN_VERSION_INCLUDE;
}>;

export function stemPreview(stem: string, max = 140): string {
  const flat = stem.replace(/\s+/g, ' ').trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

export function toAdminListItem(q: AdminQuestionRow, currentStem: string): AdminQuestionListItem {
  return {
    id: q.id,
    status: q.status as ContentStatus,
    type: q.type,
    difficulty: q.difficulty,
    source: q.source,
    stemPreview: stemPreview(currentStem),
    topic: { id: q.topic.id, title: q.topic.title },
    chapter: { id: q.topic.chapter.id, title: q.topic.chapter.title },
    subject: q.topic.chapter.subject,
    grade: q.topic.chapter.grade,
    currentVersion: q.currentVersion,
    publishedVersion: q.publishedVersion?.version ?? null,
    tags: q.tags.map((t) => t.tag),
    updatedAt: q.updatedAt.toISOString(),
  };
}

export function toVersionDto(v: AdminVersionRow): QuestionVersionDto {
  return {
    id: v.id,
    version: v.version,
    status: v.status as ContentStatus,
    type: v.type,
    format: v.format,
    difficulty: v.difficulty,
    stem: v.stem,
    options: v.options.map((o) => ({
      key: o.key,
      label: o.label,
      imageUrl: o.imageUrl,
      side: o.side,
    })),
    answerKey: json<AnswerKey>(v.answerKey),
    explanation: v.explanation,
    hint: v.hint,
    marks: num(v.marks),
    expectedTimeSec: v.expectedTimeSec,
    learningObjective: v.learningObjective,
    assets: v.assets.map((a) => ({ url: a.url, alt: a.alt, role: a.role })),
    changeNote: v.changeNote,
    createdAt: v.createdAt.toISOString(),
    createdBy: v.createdBy ? { id: v.createdBy.id, name: v.createdBy.name } : null,
    passage: v.passage ? toPassageDto(v.passage) : null,
    passageOrder: v.passage ? v.passageOrder : null,
  };
}
