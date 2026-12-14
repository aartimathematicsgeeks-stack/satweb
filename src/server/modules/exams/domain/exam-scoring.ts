/**
 * Pure exam scoring aggregation. Per-question correctness and marks come exclusively from
 * the shared evaluator (evaluateAnswer + scoreExamQuestion) applied to the pinned version.
 */
import type { AnswerKey, QuestionResponse } from '@/shared/validation';
import {
  evaluateAnswer,
  isAnswered,
  scoreExamQuestion,
  type Evaluation,
} from '../../questions/domain/answer-evaluator';

export interface ItemInput {
  attemptQuestionId: string;
  sectionId: string;
  subjectId: string;
  topicId: string;
  marks: number;
  negativeMarks: number;
  answerKey: AnswerKey;
  response: QuestionResponse | null;
}

export interface ScoredItem extends Omit<ItemInput, 'answerKey'> {
  answered: boolean;
  evaluation: Evaluation;
  marksAwarded: number;
}

export function scoreItem(item: ItemInput): ScoredItem {
  const evaluation = evaluateAnswer(item.answerKey, item.response);
  const answered = isAnswered(item.response);
  const { answerKey: _key, ...rest } = item;
  return {
    ...rest,
    answered,
    evaluation,
    marksAwarded: scoreExamQuestion(item.marks, item.negativeMarks, item.response, evaluation),
  };
}

const r2 = (n: number) => Math.round(n * 100) / 100;

export interface Breakdown {
  score: number;
  maxScore: number;
  /** 0–100; a net-negative score (possible with negative marking) is reported as 0 %. */
  percentage: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  sections: {
    sectionId: string;
    title: string;
    score: number;
    maxScore: number;
    correct: number;
    incorrect: number;
    unanswered: number;
  }[];
  subjects: {
    subjectId: string;
    name: string;
    score: number;
    maxScore: number;
    accuracy: number;
  }[];
  topics: { topicId: string; title: string; correct: number; total: number; accuracy: number }[];
}

export function percentageOf(score: number, maxScore: number): number {
  if (maxScore <= 0) return 0;
  return Math.min(100, Math.max(0, r2((score / maxScore) * 100)));
}

/**
 * Aggregates scored items. "correct" = fully correct; "incorrect" = answered but not fully
 * correct (partial credit included); "unanswered" = no response.
 */
export function aggregate(
  items: ScoredItem[],
  sections: { id: string; title: string }[],
  subjectNames: Map<string, string>,
  topicTitles: Map<string, string>,
): Breakdown {
  const count = (list: ScoredItem[]) => ({
    score: r2(list.reduce((s, i) => s + i.marksAwarded, 0)),
    maxScore: r2(list.reduce((s, i) => s + i.marks, 0)),
    correct: list.filter((i) => i.evaluation.isCorrect).length,
    incorrect: list.filter((i) => i.answered && !i.evaluation.isCorrect).length,
    unanswered: list.filter((i) => !i.answered).length,
  });
  const total = count(items);
  const groupBy = (key: (i: ScoredItem) => string) => {
    const m = new Map<string, ScoredItem[]>();
    for (const i of items) m.set(key(i), [...(m.get(key(i)) ?? []), i]);
    return m;
  };
  const accuracy = (c: number, n: number) => (n > 0 ? Math.round((c / n) * 10_000) / 10_000 : 0);
  return {
    ...total,
    percentage: percentageOf(total.score, total.maxScore),
    sections: sections.map((s) => ({
      sectionId: s.id,
      title: s.title,
      ...count(items.filter((i) => i.sectionId === s.id)),
    })),
    subjects: [...groupBy((i) => i.subjectId)].map(([subjectId, list]) => {
      const c = count(list);
      return {
        subjectId,
        name: subjectNames.get(subjectId) ?? 'Subject',
        score: c.score,
        maxScore: c.maxScore,
        accuracy: accuracy(c.correct, list.length),
      };
    }),
    topics: [...groupBy((i) => i.topicId)].map(([topicId, list]) => {
      const correct = list.filter((i) => i.evaluation.isCorrect).length;
      return {
        topicId,
        title: topicTitles.get(topicId) ?? 'Topic',
        correct,
        total: list.length,
        accuracy: accuracy(correct, list.length),
      };
    }),
  };
}
