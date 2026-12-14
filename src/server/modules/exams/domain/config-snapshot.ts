import type { PausePolicy } from '@/shared/constants';
import type { ExamAttemptListItem, PassageDto, StudentQuestionDto } from '@/shared/types';
import { json, num, type Prisma } from '@/server/db/prisma';

/**
 * Template configuration frozen into ExamAttempt.configSnapshot at start. Running attempts
 * read ONLY this (plus their pinned questions), so later template edits never affect them.
 */
export interface ExamConfigSnapshot {
  templateId: string;
  templateVersion: number;
  title: string;
  instructions: string | null;
  examination: { id: string; code: string; name: string } | null;
  durationSec: number;
  pausePolicy: PausePolicy;
  maxPauses: number;
  totalMarks: number;
  totalQuestions: number;
  sections: {
    id: string;
    title: string;
    instructions: string | null;
    subjectId: string | null;
    subjectName: string | null;
    order: number;
  }[];
  /**
   * Reading passages of the attempt's passage-set questions, frozen at start (attempts from before
   * passage sets have none). Passage rows are immutable too; this keeps the attempt self-contained.
   */
  passages?: PassageDto[];
}

/** Uses the attempt's frozen passage copy for a question, when the snapshot has one. */
export function withSnapshotPassage(
  q: StudentQuestionDto,
  config: Pick<ExamConfigSnapshot, 'passages'>,
): StudentQuestionDto {
  const frozen = q.passage && config.passages?.find((p) => p.id === q.passage?.id);
  return frozen ? { ...q, passage: frozen } : q;
}

export function readConfig(value: Prisma.JsonValue): ExamConfigSnapshot {
  return json<ExamConfigSnapshot>(value);
}

export const ATTEMPT_LIST_SELECT = {
  id: true,
  templateId: true,
  status: true,
  startedAt: true,
  submittedAt: true,
  configSnapshot: true,
  result: { select: { score: true, maxScore: true, percentage: true } },
} as const satisfies Prisma.ExamAttemptSelect;

export type AttemptListRow = Prisma.ExamAttemptGetPayload<{ select: typeof ATTEMPT_LIST_SELECT }>;

export function toExamAttemptListItem(a: AttemptListRow): ExamAttemptListItem {
  return {
    id: a.id,
    templateId: a.templateId,
    title: readConfig(a.configSnapshot).title,
    status: a.status,
    startedAt: a.startedAt.toISOString(),
    submittedAt: a.submittedAt?.toISOString() ?? null,
    percentage: a.result ? num(a.result.percentage) : null,
    score: a.result ? num(a.result.score) : null,
    maxScore: a.result ? num(a.result.maxScore) : null,
  };
}
