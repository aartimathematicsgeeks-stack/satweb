import { createHash } from 'node:crypto';
import type { AnswerKey } from '@/shared/validation';

/** Collapses formatting differences that do not change the meaning of a question. */
export function normaliseForHash(s: string): string {
  return s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\s*([.,;:?!])\s*/g, '$1')
    .trim();
}

/** JSON with object keys sorted recursively, so logically equal values serialise identically. */
export function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`;
  if (value && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${canonicalJson(v)}`).join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

/** Normalises answer keys so e.g. MULTIPLE_SELECT ['C','A'] and ['A','C'] hash the same. */
function normaliseAnswerKey(key: AnswerKey): unknown {
  switch (key.type) {
    case 'MULTIPLE_SELECT':
      return { ...key, correct: [...key.correct].sort() };
    case 'FILL_BLANK':
      return {
        ...key,
        blanks: key.blanks.map((b) => ({
          ...b,
          accepted: b.accepted
            .map((a) => (b.caseSensitive ? a.trim() : normaliseForHash(a)))
            .sort(),
        })),
      };
    default:
      return key;
  }
}

/**
 * SHA-256 of the normalised stem + options + answer key. Used to detect duplicate questions
 * (bulk import, AI generation). Case, whitespace and option ordering do not affect the hash.
 */
export function questionContentHash(q: {
  stem: string;
  options: { key: string; label: string; side?: 'LEFT' | 'RIGHT' | null }[];
  answerKey: AnswerKey;
  /** Passage-set questions: the passage is part of the identity (left out when null). */
  passageId?: string | null;
}): string {
  const options = [...q.options]
    .map((o) => ({ key: o.key, label: normaliseForHash(o.label), side: o.side ?? null }))
    .sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  const payload = canonicalJson({
    stem: normaliseForHash(q.stem),
    options,
    answerKey: normaliseAnswerKey(q.answerKey),
    // Undefined keys are dropped by canonicalJson, so hashes of non-passage questions are unchanged.
    passageId: q.passageId ?? undefined,
  });
  return createHash('sha256').update(payload).digest('hex');
}
