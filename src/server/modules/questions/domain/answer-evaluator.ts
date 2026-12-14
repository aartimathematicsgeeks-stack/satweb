import type { AnswerKey, QuestionResponse } from '@/shared/validation';

export interface Evaluation {
  isCorrect: boolean;
  /** 0–1 fraction of the question's marks earned (partial credit only where configured). */
  scoreFraction: number;
}

const WRONG: Evaluation = { isCorrect: false, scoreFraction: 0 };
const RIGHT: Evaluation = { isCorrect: true, scoreFraction: 1 };

export function normaliseText(s: string, caseSensitive: boolean): string {
  const t = s.normalize('NFKC').trim().replace(/\s+/g, ' ');
  return caseSensitive ? t : t.toLowerCase();
}

/**
 * Parses a student's numeric entry. Accepts integers, decimals, negative numbers,
 * simple fractions ("7/2") and mixed numbers ("3 1/2"). Thousands separators are ignored.
 * Returns null if the input is not a number.
 */
export function parseNumeric(input: string): number | null {
  const s = input.trim().replace(/,/g, '').replace(/\s+/g, ' ');
  if (!s) return null;
  const mixed = /^(-)?(\d+) (\d+)\/(\d+)$/.exec(s);
  if (mixed) {
    const [, neg, whole, n, d] = mixed;
    if (Number(d) === 0) return null;
    const v = Number(whole) + Number(n) / Number(d);
    return neg ? -v : v;
  }
  const frac = /^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(s);
  if (frac) {
    const d = Number(frac[2]);
    return d === 0 ? null : Number(frac[1]) / d;
  }
  if (!/^-?(\d+(\.\d*)?|\.\d+)$/.test(s)) return null;
  return Number(s);
}

/**
 * Pure, deterministic answer evaluation. The ONLY place correctness is decided.
 * Runs exclusively on the server; clients never receive answer keys before submission.
 */
export function evaluateAnswer(
  key: AnswerKey,
  response: QuestionResponse | null | undefined,
): Evaluation {
  if (!response || response.type !== key.type) return WRONG;

  switch (key.type) {
    case 'SINGLE_CHOICE': {
      const r = response as Extract<QuestionResponse, { type: 'SINGLE_CHOICE' }>;
      return r.optionKey === key.correct ? RIGHT : WRONG;
    }
    case 'MULTIPLE_SELECT': {
      const r = response as Extract<QuestionResponse, { type: 'MULTIPLE_SELECT' }>;
      const selected = new Set(r.optionKeys);
      const correct = new Set(key.correct);
      const exact = selected.size === correct.size && [...selected].every((k) => correct.has(k));
      if (exact) return RIGHT;
      if (!key.partialCredit || selected.size === 0) return WRONG;
      // Any wrong selection forfeits partial credit (prevents select-all gaming).
      if ([...selected].some((k) => !correct.has(k))) return WRONG;
      return {
        isCorrect: false,
        scoreFraction: Math.round((selected.size / correct.size) * 10_000) / 10_000,
      };
    }
    case 'TRUE_FALSE': {
      const r = response as Extract<QuestionResponse, { type: 'TRUE_FALSE' }>;
      return r.value === key.correct ? RIGHT : WRONG;
    }
    case 'FILL_BLANK': {
      const r = response as Extract<QuestionResponse, { type: 'FILL_BLANK' }>;
      if (r.values.length !== key.blanks.length) return WRONG;
      const allRight = key.blanks.every((blank, i) => {
        const given = r.values[i] ?? '';
        const g = normaliseText(given, blank.caseSensitive);
        if (!g) return false;
        return blank.accepted.some((a) => {
          if (normaliseText(a, blank.caseSensitive) === g) return true;
          // Numeric blanks: "0.5" matches "1/2".
          const an = parseNumeric(a);
          const gn = parseNumeric(given);
          return an !== null && gn !== null && Math.abs(an - gn) < 1e-9;
        });
      });
      return allRight ? RIGHT : WRONG;
    }
    case 'NUMERIC': {
      const r = response as Extract<QuestionResponse, { type: 'NUMERIC' }>;
      const v = parseNumeric(r.value);
      if (v === null) return WRONG;
      return Math.abs(v - key.value) <= key.tolerance + 1e-9 ? RIGHT : WRONG;
    }
    case 'MATCH': {
      const r = response as Extract<QuestionResponse, { type: 'MATCH' }>;
      const expected = Object.entries(key.pairs);
      if (Object.keys(r.pairs).length !== expected.length) return WRONG;
      return expected.every(([l, rr]) => r.pairs[l] === rr) ? RIGHT : WRONG;
    }
  }
}

/** True when the response contains an actual answer (used for "unanswered" counts). */
export function isAnswered(response: QuestionResponse | null | undefined): boolean {
  if (!response) return false;
  switch (response.type) {
    case 'SINGLE_CHOICE':
      return Boolean(response.optionKey);
    case 'MULTIPLE_SELECT':
      return response.optionKeys.length > 0;
    case 'TRUE_FALSE':
      return typeof response.value === 'boolean';
    case 'FILL_BLANK':
      return response.values.some((v) => v.trim().length > 0);
    case 'NUMERIC':
      return response.value.trim().length > 0;
    case 'MATCH':
      return Object.keys(response.pairs).length > 0;
  }
}

/**
 * Marks for one exam question under configurable rules:
 * correct → marks × fraction; answered-but-wrong → −negativeMarks; unanswered → 0.
 * Partial credit never incurs negative marking.
 */
export function scoreExamQuestion(
  marks: number,
  negativeMarks: number,
  response: QuestionResponse | null | undefined,
  evaluation: Evaluation,
): number {
  if (!isAnswered(response)) return 0;
  if (evaluation.scoreFraction > 0) return Math.round(marks * evaluation.scoreFraction * 100) / 100;
  return -Math.abs(negativeMarks);
}
