import type { QuestionType } from '@/shared/constants';
import { aiGeneratedQuestionSchema, type AiGeneratedQuestion } from '@/shared/validation';
import { parseNumeric } from '../../questions/domain/answer-evaluator';
import { findExpressions, parseNumberLabel, sameNumber } from './arithmetic';

/**
 * Deterministic quality gates applied to every AI-generated question, on top of the strict
 * Zod schema. Anything failing here is rejected (never stored).
 */

/** Extracts the JSON object from an LLM response, tolerating ```json fences and leading prose. */
export function extractJson(text: string): unknown {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(text);
  const body = (fenced ? fenced[1]! : text).trim();
  try {
    return JSON.parse(body) as unknown;
  } catch {
    const start = body.indexOf('{');
    const end = body.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(body.slice(start, end + 1)) as unknown;
      } catch {
        return undefined;
      }
    }
    return undefined;
  }
}

/** Returns the `questions` array of a generation response, or null if the shape is wrong. */
export function extractQuestionItems(text: string): unknown[] | null {
  const parsed = extractJson(text);
  if (Array.isArray(parsed)) return parsed;
  if (
    parsed &&
    typeof parsed === 'object' &&
    Array.isArray((parsed as { questions?: unknown }).questions)
  )
    return (parsed as { questions: unknown[] }).questions;
  return null;
}

export type ValidationOutcome =
  { ok: true; question: AiGeneratedQuestion } | { ok: false; errors: string[] };

export function validateGeneratedItem(raw: unknown): ValidationOutcome {
  const parsed = aiGeneratedQuestionSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((i) =>
        i.path.length ? `${i.path.join('.')}: ${i.message}` : i.message,
      ),
    };
  }
  return { ok: true, question: parsed.data };
}

const ASKS_FOR_VALUE =
  /\b(what is|calculate|find|evaluate|work out|value of|simplify|solve|equals?)\b|=\s*(_{2,}|\?)|_{3,}/i;

/** Digits remaining once the matched expression (and an optional "= n") is removed. */
function hasOtherNumbers(normalised: string, exprText: string, extra?: string): boolean {
  let rest = normalised.replace(exprText, ' ');
  if (extra) rest = rest.replace(extra, ' ');
  return /\d/.test(rest);
}

/**
 * Verifies the answer of a maths question whose stem contains exactly one simple arithmetic
 * expression and asks for its value. Returns problems found (empty = verified or not applicable).
 */
export function verifyArithmetic(q: AiGeneratedQuestion): string[] {
  const exprs = findExpressions(q.stem);
  if (exprs.length !== 1) return [];
  const e = exprs[0]!;
  const ak = q.answerKey;

  if (ak.type === 'TRUE_FALSE') {
    const after = /^\s*=\s*(-?\d+(?:\.\d+)?)/.exec(e.normalised.slice(e.end));
    if (!after) return [];
    if (hasOtherNumbers(e.normalised, e.text, after[0])) return [];
    const claimed = Number(after[1]);
    const truth = sameNumber(e.value, claimed);
    return truth === ak.correct
      ? []
      : [`Arithmetic check failed: ${e.text} = ${e.value}, so the statement is ${truth}`];
  }

  if (!ASKS_FOR_VALUE.test(q.stem) || hasOtherNumbers(e.normalised, e.text)) return [];
  const mismatch = (given: string) => [
    `Arithmetic check failed: ${e.text} = ${e.value}, but the answer is ${given}`,
  ];

  switch (ak.type) {
    case 'NUMERIC':
      return sameNumber(ak.value, e.value, ak.tolerance) ? [] : mismatch(String(ak.value));
    case 'FILL_BLANK': {
      if (ak.blanks.length !== 1) return [];
      const nums = ak.blanks[0]!.accepted.map((a) => parseNumeric(a));
      if (nums.every((n) => n === null)) return [];
      return nums.some((n) => n !== null && sameNumber(n, e.value))
        ? []
        : mismatch(ak.blanks[0]!.accepted.join(' / '));
    }
    case 'SINGLE_CHOICE': {
      const label = q.options.find((o) => o.key === ak.correct)?.label ?? '';
      const n = parseNumberLabel(label);
      if (n === null) return [];
      return sameNumber(n, e.value) ? [] : mismatch(label);
    }
    default:
      return [];
  }
}

/** Structural checks beyond the schema. `isMaths` enables arithmetic verification. */
export function checkGeneratedQuestion(
  q: AiGeneratedQuestion,
  ctx: { requestedType: QuestionType; isMaths: boolean },
): string[] {
  const problems: string[] = [];
  if (q.type !== ctx.requestedType)
    problems.push(`Expected a ${ctx.requestedType} question but got ${q.type}`);

  const labels = q.options.map((o) => o.label.trim());
  if (labels.some((l) => l.length === 0)) problems.push('Every option needs a non-empty label');
  const lower = labels.map((l) => l.toLowerCase());
  if (new Set(lower).size !== lower.length) problems.push('Option labels must be unique');
  const keys = new Set(q.options.map((o) => o.key));

  const ak = q.answerKey;
  switch (ak.type) {
    case 'SINGLE_CHOICE':
      if (!keys.has(ak.correct)) problems.push(`Correct option ${ak.correct} does not exist`);
      break;
    case 'MULTIPLE_SELECT':
      for (const k of ak.correct)
        if (!keys.has(k)) problems.push(`Correct option ${k} does not exist`);
      if (new Set(ak.correct).size !== ak.correct.length)
        problems.push('Correct options must not repeat');
      if (ak.correct.length >= q.options.length)
        problems.push('At least one option must be incorrect');
      break;
    case 'NUMERIC':
      if (!Number.isFinite(ak.value) || !Number.isFinite(ak.tolerance))
        problems.push('Numeric answer must be finite');
      break;
    case 'FILL_BLANK': {
      const markers = (q.stem.match(/_{3,}/g) ?? []).length;
      if (markers > 0 && markers !== ak.blanks.length)
        problems.push(
          `The stem has ${markers} blank(s) but the answer key has ${ak.blanks.length}`,
        );
      break;
    }
    case 'MATCH': {
      const rights = Object.values(ak.pairs);
      if (new Set(rights).size !== rights.length)
        problems.push('Each right-hand option may be used only once');
      break;
    }
    case 'TRUE_FALSE':
      break;
  }
  if (!q.explanation.trim()) problems.push('Explanation is required');
  if (ctx.isMaths) problems.push(...verifyArithmetic(q));
  return problems;
}
