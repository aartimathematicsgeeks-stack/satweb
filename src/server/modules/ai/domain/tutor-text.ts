import type { AnswerKey } from '@/shared/validation';
import { normaliseMath } from './arithmetic';
import type { TutorSpec } from './specs';

export const MAX_TUTOR_REPLY_CHARS = 1200;

/**
 * Cleans model output before it reaches a student: removes links, URLs, e-mail addresses,
 * phone-number-like strings and HTML, collapses whitespace and caps the length.
 */
export function sanitiseTutorReply(text: string, max = MAX_TUTOR_REPLY_CHARS): string {
  let s = text
    // HTML tags only (a tag name right after '<'), so inequalities like $x < 3$ … $y > 1$ survive.
    .replace(/<\/?[a-z][a-z0-9-]*(?:\s[^<>]{0,200})?\/?>/gi, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\b(?:https?:\/\/|ftp:\/\/|www\.)\S+/gi, '')
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '')
    .replace(
      /\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|org|net|io|in|co|edu|gov|app|dev|ai)\b(?:\/\S*)?/g,
      '',
    )
    .replace(/\+?\d[\d\s().-]{7,}\d/g, (m) => (m.replace(/\D/g, '').length >= 9 ? '' : m))
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (s.length > max) {
    const cut = s.slice(0, max);
    const lastStop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
    s = `${(lastStop > max * 0.5 ? cut.slice(0, lastStop + 1) : cut).trim()}…`;
  }
  return s;
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Plain text forms of the correct answer that a hint must not contain. */
export function answerTokens(key: AnswerKey, options: { key: string; label: string }[]): string[] {
  const label = (k: string) => options.find((o) => o.key === k)?.label ?? '';
  switch (key.type) {
    case 'SINGLE_CHOICE':
      return [label(key.correct)];
    case 'MULTIPLE_SELECT':
      return key.correct.map(label);
    case 'NUMERIC':
      return [String(key.value)];
    case 'FILL_BLANK':
      return key.blanks.flatMap((b) => b.accepted);
    case 'TRUE_FALSE':
    case 'MATCH':
      return [];
  }
}

/**
 * True if a hint reply appears to give away the answer. Conservative: when in doubt the
 * caller replaces the reply with a generic nudge.
 */
export function revealsAnswer(
  reply: string,
  key: AnswerKey,
  options: { key: string; label: string }[],
  stem: string,
): boolean {
  const text = normaliseMath(reply).toLowerCase();
  const stemText = normaliseMath(stem).toLowerCase();
  if (key.type === 'TRUE_FALSE') {
    return /\b(answer is|it is|it's|statement is|that's|that is)\s+(true|false|correct|incorrect)\b/.test(
      text,
    );
  }
  if (
    key.type === 'SINGLE_CHOICE' &&
    new RegExp(
      `\\b(option|answer|choice)\\s*\\(?${escapeRe(key.correct.toLowerCase())}\\)?\\b`,
    ).test(text)
  )
    return true;
  for (const raw of answerTokens(key, options)) {
    const token = normaliseMath(raw).toLowerCase().trim();
    if (!token) continue;
    const re = new RegExp(`(^|[^a-z0-9.])${escapeRe(token)}($|[^a-z0-9])`);
    if (!re.test(text)) continue;
    // The token also appears in the question itself (e.g. a number in the stem): only treat
    // it as a giveaway when it is stated as a result.
    if (re.test(stemText)) {
      if (new RegExp(`(=|answer is|equals|is)\\s*${escapeRe(token)}($|[^a-z0-9])`).test(text))
        return true;
      continue;
    }
    return true;
  }
  return false;
}

export const SAFE_HINT_NUDGE =
  'Let’s take it one step at a time. Read the question again slowly and underline what it asks you to find. What do you already know that could help with the first step?';

// ---------------------------------------------------------------------------- mock tutor
const OPENER = 'Let’s reason through this carefully.';

function operationHint(stem: string): string | null {
  const s = normaliseMath(stem);
  if (/\d\s*\*\s*\(?\d/.test(s))
    return 'Can you break one factor into easier parts, multiply each part, and then add the results?';
  if (/\d\s*\/\s*\d/.test(s))
    return 'Which number, multiplied by the number you are dividing by, gives the bigger number?';
  if (/\d\s*-\s*\d/.test(s))
    return 'Try estimating the difference first, then work it out exactly. Does your answer match the estimate?';
  if (/\d\s*\+\s*\d/.test(s))
    return 'Try estimating the sum first, then work it out exactly. Does your answer match the estimate?';
  return null;
}

/** Deterministic, Socratic tutor reply used by the offline mock provider. */
export function mockTutorReply(spec: TutorSpec): string {
  const opener = OPENER;
  const topic = spec.topicTitle ? ` in ${spec.topicTitle}` : '';
  const q = spec.question;

  if (spec.mode === 'hint') {
    if (q) {
      const typeHint: Record<string, string> = {
        SINGLE_CHOICE: 'Look at each option and cross out the ones that cannot be right.',
        MULTIPLE_SELECT: 'More than one option may be right, so check every option on its own.',
        TRUE_FALSE: 'Check each part of the statement. Is every part of it correct?',
        FILL_BLANK:
          'Think about which word or number would make the sentence complete and correct.',
        NUMERIC: 'Write down the numbers you are given and decide which operation you need.',
        MATCH: 'Start with the pair you are most sure about, then match the rest.',
      };
      return [
        opener,
        operationHint(q.stem) ?? typeHint[q.type] ?? '',
        'What do you think the first step should be?',
      ]
        .filter(Boolean)
        .join(' ');
    }
    return `${opener} Which part feels tricky${topic}? Try writing down what you already know first: what could your first step be?`;
  }

  if (spec.mode === 'why_wrong' && q) {
    const parts: string[] = [opener];
    if (q.studentAnswer) parts.push(`You answered ${q.studentAnswer}.`);
    if (q.correctAnswer) parts.push(`The correct answer is ${q.correctAnswer}.`);
    if (q.explanation) parts.push(q.explanation);
    parts.push(
      'Can you spot the step where your thinking went a different way? Try a similar question to check.',
    );
    return parts.join(' ');
  }

  // explain
  if (q) {
    return [
      opener,
      'First, let’s understand what the question is asking you to find.',
      operationHint(q.stem) ?? 'Which idea from your lesson fits this question?',
      'Have a go at the first step and tell me what you get.',
    ].join(' ');
  }
  const depth = 'Try stating the key idea in your own words, then test it on an example.';
  return `${opener} Let’s explore your question${topic}. ${depth} What do you already know about it?`;
}
