/**
 * Rewrites em dashes ("—") out of user-visible prose, choosing the punctuation a careful
 * editor would use instead. Pure and idempotent: text without an em dash is returned as is.
 *
 * Shared by the seed files (rewritten once with this function) and `scripts/fix-em-dashes.ts`
 * (which rewrites database rows), so seeded content and migrated content come out identical.
 *
 * Rules, in order, for each dash (spacing around it does not matter):
 *  1. Maths is never touched: `$…$`, `$$…$$`, `\(…\)` and `\[…\]` are masked first.
 *  2. A text that is only a dash (an empty table cell) becomes "n/a".
 *  3. Digit—digit (no spaces) is a range and becomes an en dash: "5—10" → "5–10".
 *  4. A dash at the start or end of a line is dropped ("— The team" → "The team").
 *  5. Two dashes in one sentence enclose an aside and become parentheses
 *     ("365 days — one year — to go" → "365 days (one year) to go"); commas inside brackets.
 *  6. Otherwise, by what follows the dash and what precedes it:
 *     - after a bare "Yes"/"No", or before "and", "but", "not", "which"… → comma;
 *     - before a short count such as "4 of them" or "5 rows" → parentheses;
 *     - after a short label of up to three words ("Car — 19", "Mock Test 1 — Math") → colon;
 *     - before a new clause ("it", "they", "that", "each", "only", "if", "does", an
 *       imperative such as "use"/"check"/"see") → full stop and a capital letter;
 *     - before "like", "just", "never", "with", "as"… → comma;
 *     - anything else → colon, or (when the sentence already has a colon) parentheses for a
 *       short tail and a new sentence for a long one.
 */

const EM = '\u2014';
/** Opaque stand-ins (Unicode private use area) for masked maths and template placeholders. */
const MASK_OPEN = '';
const MASK_CLOSE = '';
const MATH_RE = /\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\\\([\s\S]+?\\\)|\\\[[\s\S]+?\\\]/g;

const STRONG_COMMA = new Set(
  'and but or nor so yet not which who whose including especially because though although unless whereas while rather instead'.split(
    ' ',
  ),
);

const QUESTION_WORDS = new Set('which what who whom how where when why'.split(' '));

const SPLIT = new Set(
  [
    // pronouns and determiners that start a new clause
    "it its it’s it's they they’re they're they’ll they'll we we’re we're we’ll we'll you you’re you're you’ll you'll",
    "he she i this these those that that’s that's there there’s there's here each every all everyone everything nothing only if",
    // auxiliaries opening a question
    'does do did is are can will would could should was were has have',
    // imperatives
    "use check try see open be don’t don't reject look keep remember make write read ask add choose find start think take please always learn stop join count cover",
  ]
    .join(' ')
    .split(' '),
);

const SOFT_COMMA = new Set(
  'like just never with without as such both even useful important then of from for almost nearly often usually sometimes mostly perhaps probably plus longer shorter more less about after before until once whether either neither also at in on by to into over under'.split(
    ' ',
  ),
);

/** Sentence boundary: terminal punctuation, optional closing quote/bracket, then space or end. */
const SENTENCE_END = /[.!?…]["”’)]?(?=\s|$)/;

function words(s: string): number {
  const t = s.trim();
  return t ? t.split(/\s+/).length : 0;
}

function capitalise(s: string): string {
  return s.replace(/^(["“‘'(]*)(\p{Ll})/u, (_, q: string, c: string) => q + c.toUpperCase());
}

function lastBoundary(left: string, re: RegExp): number {
  let at = 0;
  for (const m of left.matchAll(re)) at = m.index + m[0].length;
  return at;
}

function isLabel(clause: string): boolean {
  const n = words(clause);
  return n > 0 && n <= 3 && !clause.includes(',');
}

/** Whether `left` (the sentence so far) has an unclosed "(". */
function insideBrackets(left: string): boolean {
  return (left.match(/\(/g)?.length ?? 0) > (left.match(/\)/g)?.length ?? 0);
}

function join(left: string, sep: string, right: string): string {
  if (sep === '. ') return `${left}. ${capitalise(right)}`;
  return left + sep + right;
}

function rewriteOne(line: string, idx: number): string {
  let a = idx;
  while (a > 0 && /\s/.test(line[a - 1]!)) a--;
  let b = idx + 1;
  while (b < line.length && /\s/.test(line[b]!)) b++;
  const left = line.slice(0, a);
  const right = line.slice(b);

  if (!left.trim()) return left + right;
  if (!right.trim()) return left + right;
  // A quoted word or phrase as the label: '"Dull" — something that does not shine'.
  if (/^["“][^"”]+["”]$/.test(left.slice(lastBoundary(left, /[.!?…]["”’)]?\s+(?=["“])/g)).trim())) {
    return `${left}: ${right}`;
  }
  // Punctuation right after the dash, or a dash right after a full stop or comma: just drop it.
  if (/^[,.;:!?)\]]/.test(right)) return left + right;
  if (/[.!?]["”’]?$/.test(left)) return `${left} ${capitalise(right)}`;
  if (/[,;:(]$/.test(left)) return `${left}${/\($/.test(left) ? '' : ' '}${right}`;

  const sentenceStart = lastBoundary(left, /[.!?…]["”’)]?\s+/g);
  const leftSentence = left.slice(sentenceStart);
  const endMatch = SENTENCE_END.exec(right);
  const rightSentence = endMatch ? right.slice(0, endMatch.index) : right;
  const bracketed = insideBrackets(leftSentence);

  // Rule 5: a pair of dashes around an aside.
  const second = rightSentence.indexOf(EM);
  if (second > 0) {
    const inner = rightSentence.slice(0, second).trim();
    const after = right.slice(second + 1).replace(/^\s+/, '');
    if (
      words(leftSentence) >= 3 &&
      inner &&
      !/[;:]/.test(inner) &&
      words(inner) <= 14 &&
      after &&
      !/^[.!?]/.test(after)
    ) {
      if (bracketed) return `${left}, ${inner}${/^[,;:]/.test(after) ? '' : ','} ${after}`;
      const afterFirst = /^([\p{L}’']+)/u.exec(after)?.[1]?.toLowerCase() ?? '';
      const glue = /^[,;:)]/.test(after) ? '' : STRONG_COMMA.has(afterFirst) ? ', ' : ' ';
      return `${left} (${inner})${glue}${after}`;
    }
  }

  const clauseStart = Math.max(sentenceStart, lastBoundary(left, /[:;]\s+|\(/g));
  const leftClause = left.slice(clauseStart).trim();
  const first = /^["“‘'(]*([\p{L}\p{N}’'-]+)/u.exec(right)?.[1]?.toLowerCase() ?? '';
  const clauseEnd = /[;]|[.!?…]["”’)]?(?=\s|$)|\u2014/.exec(right);
  const rightClause = (clauseEnd ? right.slice(0, clauseEnd.index) : right).trim();

  const question = right.charAt(rightSentence.length) === '?';
  if (/^(yes|no)$/i.test(leftClause)) return join(left, ', ', right);
  // "Metals or non-metals — which conduct?" → colon before the question.
  if (question && QUESTION_WORDS.has(first)) return join(left, ': ', right);
  if (STRONG_COMMA.has(first)) return join(left, ', ', right);

  // A short count after a list: "a, i, e — 3 of them" → "a, i, e (3 of them)".
  if (/^\d/.test(rightClause) && words(rightClause) <= 4) {
    // "Car — 19; Train — 4" is a list of label/value pairs (colon); "…: Kabir — 1." is a count.
    const bare = /^[\d.,]+$/.test(rightClause);
    const afterColon = clauseStart > sentenceStart && clauseStart === lastBoundary(left, /:\s+/g);
    const pairList = right.charAt(right.indexOf(rightClause) + rightClause.length) === ';';
    if (!(bare && isLabel(leftClause) && (pairList || !afterColon))) {
      const rest = right.slice(right.indexOf(rightClause) + rightClause.length);
      return `${left} (${rightClause})${rest}`;
    }
  }

  const sentence = leftSentence + rightSentence;
  if (isLabel(leftClause)) return join(left, ': ', right);
  if (SPLIT.has(first)) return join(left, '. ', right);
  // A soft link word before a list reads better after a colon.
  if (SOFT_COMMA.has(first)) return join(left, rightSentence.includes(',') ? ': ' : ', ', right);
  if (sentence.includes(':')) {
    if (words(rightSentence) <= 6 && !bracketed && !rightSentence.includes(EM)) {
      return `${left} (${rightSentence.trim()})${right.slice(rightSentence.length)}`;
    }
    return join(left, '. ', right);
  }
  return join(left, ': ', right);
}

function rewriteLine(line: string): string {
  if (line.trim() === EM) return line.replace(EM, 'n/a');
  let s = line.replace(/(\d)\u2014(?=\d)/g, '$1\u2013');
  s = s.replace(/^(\s*)\u2014\s*/, '$1').replace(/\s*\u2014\s*$/, '');
  let guard = 0;
  for (let idx = s.indexOf(EM); idx >= 0 && guard < 1000; idx = s.indexOf(EM), guard++) {
    s = rewriteOne(s, idx);
  }
  return s;
}

/** Replaces every em dash in `text` following the rules above. Idempotent. */
export function removeEmDashes(text: string): string {
  if (!text.includes(EM)) return text;
  const masked: string[] = [];
  const s = text.replace(MATH_RE, (m) => {
    masked.push(m);
    return `${MASK_OPEN}${masked.length - 1}${MASK_CLOSE}`;
  });
  const out = s.split('\n').map(rewriteLine).join('\n');
  return out.replace(
    new RegExp(`${MASK_OPEN}(\\d+)${MASK_CLOSE}`, 'g'),
    (_, i: string) => masked[Number(i)]!,
  );
}

/** Rewrites every string value inside a JSON value (never object keys). */
export function removeEmDashesDeep<T>(value: T): T {
  if (typeof value === 'string') return removeEmDashes(value) as T;
  if (Array.isArray(value)) return value.map((v) => removeEmDashesDeep(v)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, removeEmDashesDeep(v)]),
    ) as T;
  }
  return value;
}
