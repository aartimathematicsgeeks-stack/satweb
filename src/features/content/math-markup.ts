/**
 * Converts the authored light markup into safe HTML:
 *   $inline$, $$block$$ (KaTeX), **bold**, *italic*, "\n" line breaks,
 *   pipe tables (consecutive lines that start and end with "|"; the first row is the header; a
 *   markdown separator row like "|---|---|" is ignored), and a line of just "---" as a divider
 *   (used between a reading passage and its question; see splitPassageStem).
 */
import katex from 'katex';

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function inlineMarkup(s: string): string {
  return escapeHtml(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>')
    .replace(/\n/g, '<br/>');
}

/** A bare number in math delimiters, e.g. "$-21$" or "$3.5$". */
const PLAIN_NUMBER = /^\s*[-\u2212]?\s*\d[\d,]*(?:\.\d+)?\s*$/;

/**
 * Renders a bare number as plain text (with a true minus sign) instead of KaTeX, so "$-21$" looks
 * like the plain "21" beside it in an answer list or a sentence rather than switching font.
 */
function plainNumber(tex: string): string {
  return escapeHtml(tex.replace(/\s+/g, '').replace(/^-/, '\u2212'));
}

function renderInline(text: string): string {
  const out: string[] = [];
  const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    out.push(inlineMarkup(text.slice(last, m.index)));
    const block = m[1] !== undefined;
    const tex = (block ? m[1] : m[2]) ?? '';
    if (!block && PLAIN_NUMBER.test(tex)) {
      out.push(plainNumber(tex));
      last = m.index + m[0].length;
      continue;
    }
    try {
      // trust:false + no \href etc.: content is staff-authored but still treated as untrusted.
      out.push(
        katex.renderToString(tex, {
          displayMode: block,
          throwOnError: false,
          trust: false,
          strict: 'ignore',
          // HTML for the look plus a visually hidden MathML copy (with the TeX as an annotation).
          // HTML alone puts a fraction's denominator first in the DOM, so screen readers and
          // crawlers/AI assistants read 3/4 as "4 3"; the HTML layer is aria-hidden.
          output: 'htmlAndMathml',
        }),
      );
    } catch {
      out.push(`<code>${escapeHtml(tex)}</code>`);
    }
    last = m.index + m[0].length;
  }
  out.push(inlineMarkup(text.slice(last)));
  return out.join('');
}

/** Splits a table row into cells on "|" outside $…$ math (so $|x|$ stays in one cell). */
function splitRow(line: string): string[] {
  const body = line.trim().slice(1, -1);
  const cells: string[] = [];
  let cur = '';
  let inMath = false;
  for (const ch of body) {
    if (ch === '$') inMath = !inMath;
    if (ch === '|' && !inMath) {
      cells.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  cells.push(cur.trim());
  return cells;
}

const isTableLine = (l: string) => {
  const t = l.trim();
  return t.length >= 2 && t.startsWith('|') && t.endsWith('|');
};
const isSeparatorRow = (cells: string[]) => cells.every((c) => /^:?-{2,}:?$/.test(c));

function renderTable(lines: string[]): string {
  const rows = lines.map(splitRow).filter((r) => !isSeparatorRow(r));
  const [head, ...body] = rows;
  if (!head) return '';
  const th = head.map((c) => `<th scope="col">${renderInline(c)}</th>`).join('');
  const trs = body
    .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="rich-table"><table><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`;
}

export function renderMathMarkup(text: string): string {
  if (!text.includes('|') && !/^\s*---\s*$/m.test(text)) return renderInline(text);
  const out: string[] = [];
  const lines = text.split('\n');
  let buf: string[] = [];
  const flush = () => {
    if (buf.length) out.push(renderInline(buf.join('\n').replace(/^\n+|\n+$/g, '')));
    buf = [];
  };
  for (let i = 0; i < lines.length;) {
    const line = lines[i]!;
    if (isTableLine(line)) {
      flush();
      const block: string[] = [];
      while (i < lines.length && isTableLine(lines[i]!)) block.push(lines[i++]!);
      out.push(renderTable(block));
      continue;
    }
    if (line.trim() === '---') {
      flush();
      out.push('<hr class="rich-divider"/>');
      i++;
      continue;
    }
    buf.push(line);
    i++;
  }
  flush();
  return out.join('');
}

/** Separator between a reading passage and its question inside one stem. */
export const PASSAGE_SEPARATOR = '\n\n---\n\n';

/** A stem "passage / question" split in two (passage null when the stem has no separator). */
export function splitPassageStem(stem: string): { passage: string | null; question: string } {
  const m = /\n\s*---\s*\n/.exec(stem);
  if (!m) return { passage: null, question: stem };
  return {
    passage: stem.slice(0, m.index).trim(),
    question: stem.slice(m.index + m[0].length).trim(),
  };
}
