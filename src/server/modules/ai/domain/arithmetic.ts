/**
 * A tiny, safe arithmetic evaluator (no eval / Function). Supports integers and decimals,
 * + − × * ÷ /, unary minus and parentheses. Used to verify AI-generated maths questions.
 */

type Token =
  | { kind: 'num'; value: number }
  | { kind: 'op'; value: '+' | '-' | '*' | '/' }
  | { kind: 'lp' }
  | { kind: 'rp' };

/** Converts LaTeX/Unicode operators to plain ASCII and removes `$` delimiters. */
export function normaliseMath(s: string): string {
  return s
    .replace(/\$/g, ' ')
    .replace(/\\times|\\cdot|×|·|✕/g, '*')
    .replace(/\\div|÷/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/\\left|\\right/g, '')
    .replace(/\\[,;! ]/g, ' ');
}

function tokenize(input: string): Token[] | null {
  const tokens: Token[] = [];
  let i = 0;
  while (i < input.length) {
    const c = input[i]!;
    if (c === ' ' || c === '\t' || c === '\n') {
      i++;
    } else if (/[0-9.]/.test(c)) {
      const m = /^\d+(\.\d+)?|^\.\d+/.exec(input.slice(i));
      if (!m) return null;
      tokens.push({ kind: 'num', value: Number(m[0]) });
      i += m[0].length;
    } else if (c === '+' || c === '-' || c === '*' || c === '/') {
      tokens.push({ kind: 'op', value: c });
      i++;
    } else if (c === '(') {
      tokens.push({ kind: 'lp' });
      i++;
    } else if (c === ')') {
      tokens.push({ kind: 'rp' });
      i++;
    } else {
      return null;
    }
  }
  return tokens;
}

export interface Evaluated {
  value: number;
  /** Number of binary operators applied (0 means the input was just a number). */
  operators: number;
}

/** Evaluates an expression; returns null if it is not a valid arithmetic expression. */
export function evaluateExpression(expr: string): Evaluated | null {
  const tokens = tokenize(normaliseMath(expr));
  if (!tokens || tokens.length === 0) return null;
  let pos = 0;
  let operators = 0;
  const peek = () => tokens[pos];

  // expr := term (('+'|'-') term)*
  const parseExpr = (): number | null => {
    let left = parseTerm();
    if (left === null) return null;
    for (let t = peek(); t && t.kind === 'op' && (t.value === '+' || t.value === '-'); t = peek()) {
      pos++;
      const right = parseTerm();
      if (right === null) return null;
      left = t.value === '+' ? left + right : left - right;
      operators++;
    }
    return left;
  };
  // term := factor (('*'|'/') factor)*
  const parseTerm = (): number | null => {
    let left = parseFactor();
    if (left === null) return null;
    for (let t = peek(); t && t.kind === 'op' && (t.value === '*' || t.value === '/'); t = peek()) {
      pos++;
      const right = parseFactor();
      if (right === null) return null;
      if (t.value === '/') {
        if (right === 0) return null;
        left = left / right;
      } else left = left * right;
      operators++;
    }
    return left;
  };
  // factor := '-' factor | num | '(' expr ')'
  const parseFactor = (): number | null => {
    const t = peek();
    if (!t) return null;
    if (t.kind === 'op' && t.value === '-') {
      pos++;
      const v = parseFactor();
      return v === null ? null : -v;
    }
    if (t.kind === 'num') {
      pos++;
      return t.value;
    }
    if (t.kind === 'lp') {
      pos++;
      const v = parseExpr();
      if (v === null || peek()?.kind !== 'rp') return null;
      pos++;
      return v;
    }
    return null;
  };

  const value = parseExpr();
  if (value === null || pos !== tokens.length || !Number.isFinite(value)) return null;
  return { value: Math.round(value * 1e9) / 1e9, operators };
}

export interface FoundExpression {
  text: string;
  value: number;
  /** Index just after the expression in the normalised string. */
  end: number;
  normalised: string;
}

/**
 * Finds arithmetic expressions (at least one binary operator) inside free text such as
 * "What is $36 \div 4$?" → [{ text: "36 / 4", value: 9 }].
 */
export function findExpressions(text: string): FoundExpression[] {
  const normalised = normaliseMath(text);
  const out: FoundExpression[] = [];
  const re = /[\d(.][\d\s.+\-*/()]*[\d)]/g;
  for (let m = re.exec(normalised); m; m = re.exec(normalised)) {
    let candidate = m[0];
    // Trim unbalanced trailing/leading parentheses picked up from prose.
    while (candidate.startsWith('(') && !candidate.includes(')')) candidate = candidate.slice(1);
    const ev = evaluateExpression(candidate);
    if (ev && ev.operators > 0) {
      out.push({ text: candidate.trim(), value: ev.value, end: m.index + m[0].length, normalised });
    }
  }
  return out;
}

/** Parses a plain numeric label like "42", "-3.5" or "$12$". */
export function parseNumberLabel(label: string): number | null {
  const s = normaliseMath(label).replace(/,/g, '').trim();
  if (!/^-?(\d+(\.\d+)?|\.\d+)$/.test(s)) return null;
  return Number(s);
}

export function sameNumber(a: number, b: number, tolerance = 0): boolean {
  return Math.abs(a - b) <= tolerance + 1e-9;
}
