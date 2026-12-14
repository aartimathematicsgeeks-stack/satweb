import { createHash } from 'node:crypto';
import { DIFFICULTY_RANK, type Difficulty } from '@/shared/constants';
import type { AiGeneratedQuestion } from '@/shared/validation';
import { relevantFacts, type Fact } from './fact-bank';
import { isMathsSubject, type GenerationSpec } from './specs';

/**
 * Deterministic offline question generator used by MockLlmProvider. Maths questions are built
 * programmatically, with every answer and distractor computed in code. Non-maths questions are
 * assembled from the verified fact bank. Output follows the same JSON contract as a live model.
 */

type Rng = () => number;

export function seededRng(seed: string): Rng {
  let h = createHash('sha256').update(seed).digest().readUInt32LE(0);
  // mulberry32
  return () => {
    h = (h + 0x6d2b79f5) >>> 0;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));

function shuffle<T>(rng: Rng, items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

const KEYS = ['A', 'B', 'C', 'D', 'E', 'F'];
const MARKS: Record<Difficulty, number> = { EASY: 1, MEDIUM: 2, HARD: 3, CHALLENGE: 4 };

// ---------------------------------------------------------------------------- maths
type Op = '+' | '-' | '*' | '/';
interface Expr {
  latex: string;
  value: number;
  op: Op;
  description: string;
}

const OP_NAME: Record<Op, string> = {
  '+': 'addition',
  '-': 'subtraction',
  '*': 'multiplication',
  '/': 'division',
};

function addSubMax(level: number, difficulty: Difficulty): number {
  const base = [20, 100, 500, 1000][DIFFICULTY_RANK[difficulty] - 1]!;
  const factor = level <= 2 ? 0.5 : level <= 4 ? 1 : level <= 7 ? 5 : 10;
  return Math.max(10, Math.round(base * factor));
}

function mulRange(level: number, difficulty: Difficulty): [number, number, number, number] {
  const rank = DIFFICULTY_RANK[difficulty] + (level >= 6 ? 1 : 0);
  if (rank <= 1) return [2, 10, 2, 10];
  if (rank === 2) return [2, 12, 11, 25];
  if (rank === 3) return [11, 30, 11, 30];
  return [12, 50, 12, 99];
}

function makeExpr(rng: Rng, level: number, difficulty: Difficulty, index: number): Expr {
  const ops: Op[] = level <= 2 ? ['+', '-'] : ['+', '-', '*', '/'];
  const op = ops[(index + int(rng, 0, ops.length - 1)) % ops.length]!;
  const max = addSubMax(level, difficulty);
  if (difficulty === 'CHALLENGE' && level >= 3) {
    // Two-step expression: (a + b) × c
    const a = int(rng, 2, Math.min(50, max));
    const b = int(rng, 2, Math.min(50, max));
    const c = int(rng, 2, 9);
    return {
      latex: `(${a} + ${b}) \\times ${c}`,
      value: (a + b) * c,
      op: '*',
      description: `First add inside the brackets: $${a} + ${b} = ${a + b}$. Then multiply: $${a + b} \\times ${c} = ${(a + b) * c}$.`,
    };
  }
  switch (op) {
    case '+': {
      const a = int(rng, 1, max);
      const b = int(rng, 1, max);
      return {
        latex: `${a} + ${b}`,
        value: a + b,
        op,
        description: `Add the numbers: $${a} + ${b} = ${a + b}$.`,
      };
    }
    case '-': {
      const a = int(rng, 2, max);
      const b = int(rng, 1, a - 1);
      return {
        latex: `${a} - ${b}`,
        value: a - b,
        op,
        description: `Subtract: $${a} - ${b} = ${a - b}$. Check: $${a - b} + ${b} = ${a}$.`,
      };
    }
    case '*': {
      const [a1, a2, b1, b2] = mulRange(level, difficulty);
      const a = int(rng, a1, a2);
      const b = int(rng, b1, b2);
      return {
        latex: `${a} \\times ${b}`,
        value: a * b,
        op,
        description: `Multiply: $${a} \\times ${b} = ${a * b}$.`,
      };
    }
    case '/': {
      const [a1, a2, b1, b2] = mulRange(level, difficulty);
      const divisor = int(rng, a1, a2);
      const quotient = int(rng, b1, b2);
      const dividend = divisor * quotient;
      return {
        latex: `${dividend} \\div ${divisor}`,
        value: quotient,
        op,
        description: `Division undoes multiplication: $${divisor} \\times ${quotient} = ${dividend}$, so $${dividend} \\div ${divisor} = ${quotient}$.`,
      };
    }
  }
}

const HINTS: Record<Op, string> = {
  '+': 'Estimate the sum first, then add exactly and check against your estimate.',
  '-': 'Estimate the difference first, then subtract exactly and check against your estimate.',
  '*': 'Break one factor into easier parts and multiply each part.',
  '/': 'Ask yourself: which number times the divisor gives the dividend?',
};

function distractors(rng: Rng, value: number, n: number): number[] {
  const candidates = shuffle(rng, [
    value + 1,
    value - 1,
    value + 10,
    value - 10,
    value + 2,
    value - 2,
    value * 2,
    value + 100,
  ]);
  const out: number[] = [];
  for (const c of candidates)
    if (c >= 0 && c !== value && !out.includes(c) && out.length < n) out.push(c);
  return out;
}

function mathsQuestion(
  spec: GenerationSpec,
  rng: Rng,
  index: number,
  used: Set<string>,
): AiGeneratedQuestion {
  let e = makeExpr(rng, spec.gradeLevel, spec.difficulty, index);
  for (let tries = 0; used.has(e.latex) && tries < 25; tries++)
    e = makeExpr(rng, spec.gradeLevel, spec.difficulty, index + tries + 1);
  used.add(e.latex);
  const base = {
    difficulty: spec.difficulty,
    hint: HINTS[e.op],
    learningObjective: `Solve ${OP_NAME[e.op]} problems with whole numbers accurately (${spec.topicTitle}).`,
    suggestedMarks: MARKS[spec.difficulty],
  };

  switch (spec.type) {
    case 'SINGLE_CHOICE': {
      const values = shuffle(rng, [e.value, ...distractors(rng, e.value, 3)]);
      const options = values.map((v, i) => ({ key: KEYS[i]!, label: String(v) }));
      return {
        ...base,
        type: 'SINGLE_CHOICE',
        stem: `What is $${e.latex}$?`,
        options,
        answerKey: { type: 'SINGLE_CHOICE', correct: KEYS[values.indexOf(e.value)]! },
        explanation: e.description,
      };
    }
    case 'NUMERIC':
      return {
        ...base,
        type: 'NUMERIC',
        stem: `Calculate $${e.latex}$.`,
        options: [],
        answerKey: { type: 'NUMERIC', value: e.value, tolerance: 0 },
        explanation: e.description,
      };
    case 'FILL_BLANK':
      return {
        ...base,
        type: 'FILL_BLANK',
        stem: `Fill in the blank: $${e.latex} =$ ____`,
        options: [],
        answerKey: {
          type: 'FILL_BLANK',
          blanks: [{ accepted: [String(e.value)], caseSensitive: false }],
        },
        explanation: e.description,
      };
    case 'TRUE_FALSE': {
      const isTrue = index % 2 === 0;
      const claimed = isTrue
        ? e.value
        : e.value + (rng() < 0.5 && e.value > 2 ? -int(rng, 1, 2) : int(rng, 1, 3));
      return {
        ...base,
        type: 'TRUE_FALSE',
        stem: `True or false: $${e.latex} = ${claimed}$`,
        options: [],
        answerKey: { type: 'TRUE_FALSE', correct: isTrue },
        explanation: isTrue
          ? `${e.description} So the statement is true.`
          : `${e.description} The statement says ${claimed}, so it is false.`,
      };
    }
    case 'MULTIPLE_SELECT': {
      const n = Math.max(6, e.value);
      const a = int(rng, 1, n - 1);
      const b = int(rng, 1, 9);
      const c = int(rng, 1, Math.max(1, n - 2));
      const correct = [`$${a} + ${n - a}$`, `$${n + b} - ${b}$`];
      const wrong = [`$${c} + ${n - c + 1}$`, `$${n + b + 2} - ${b}$`];
      const labels = shuffle(rng, [...correct, ...wrong]);
      const options = labels.map((label, i) => ({ key: KEYS[i]!, label }));
      return {
        ...base,
        type: 'MULTIPLE_SELECT',
        stem: `Which of these have the value $${n}$? Select all that apply.`,
        options,
        answerKey: {
          type: 'MULTIPLE_SELECT',
          correct: correct.map((l) => KEYS[labels.indexOf(l)]!).sort(),
          partialCredit: false,
        },
        explanation: `$${a} + ${n - a} = ${n}$ and $${n + b} - ${b} = ${n}$, but $${c} + ${n - c + 1} = ${n + 1}$ and $${n + b + 2} - ${b} = ${n + 2}$.`,
      };
    }
    case 'MATCH': {
      const exprs: Expr[] = [e];
      for (let tries = 0; exprs.length < 3 && tries < 50; tries++) {
        const next = makeExpr(rng, spec.gradeLevel, spec.difficulty, index + tries + 1);
        if (!exprs.some((x) => x.value === next.value || x.latex === next.latex)) exprs.push(next);
      }
      const leftKeys = ['A', 'B', 'C'].slice(0, exprs.length);
      const rightKeys = ['P', 'Q', 'R'].slice(0, exprs.length);
      const rightOrder = shuffle(
        rng,
        exprs.map((_, i) => i),
      );
      const options = [
        ...exprs.map((x, i) => ({
          key: leftKeys[i]!,
          label: `$${x.latex}$`,
          side: 'LEFT' as const,
        })),
        ...rightOrder.map((ei, ri) => ({
          key: rightKeys[ri]!,
          label: String(exprs[ei]!.value),
          side: 'RIGHT' as const,
        })),
      ];
      const pairs: Record<string, string> = {};
      exprs.forEach((_, i) => (pairs[leftKeys[i]!] = rightKeys[rightOrder.indexOf(i)]!));
      return {
        ...base,
        type: 'MATCH',
        stem: 'Match each expression on the left with its value on the right.',
        options,
        answerKey: { type: 'MATCH', pairs },
        explanation: exprs.map((x) => `$${x.latex} = ${x.value}$`).join('; ') + '.',
      };
    }
  }
}

// ---------------------------------------------------------------------------- facts
function factQuestion(
  spec: GenerationSpec,
  rng: Rng,
  index: number,
  facts: Fact[],
): AiGeneratedQuestion | null {
  const f = facts[index % facts.length]!;
  const base = {
    difficulty: spec.difficulty,
    learningObjective: `Recall key facts about ${spec.topicTitle}.`,
    suggestedMarks: MARKS[spec.difficulty],
  };
  switch (spec.type) {
    case 'SINGLE_CHOICE': {
      const labels = shuffle(rng, [f.answer, ...f.distractors]);
      return {
        ...base,
        type: 'SINGLE_CHOICE',
        stem: f.question,
        options: labels.map((label, i) => ({ key: KEYS[i]!, label })),
        answerKey: { type: 'SINGLE_CHOICE', correct: KEYS[labels.indexOf(f.answer)]! },
        explanation: f.explanation,
        hint: 'Read each option carefully and rule out the ones you know are wrong.',
      };
    }
    case 'TRUE_FALSE': {
      const isTrue = index % 2 === 0;
      return {
        ...base,
        type: 'TRUE_FALSE',
        stem: `True or false: ${isTrue ? f.trueStatement : f.falseStatement}`,
        options: [],
        answerKey: { type: 'TRUE_FALSE', correct: isTrue },
        explanation: isTrue ? f.trueStatement : `This is false. ${f.trueStatement}`,
        hint: 'Think about what you have observed or learnt in class.',
      };
    }
    case 'FILL_BLANK':
      return {
        ...base,
        type: 'FILL_BLANK',
        stem: `Fill in the blank: ${f.blank.text}`,
        options: [],
        answerKey: {
          type: 'FILL_BLANK',
          blanks: [{ accepted: f.blank.accepted, caseSensitive: false }],
        },
        explanation: f.explanation,
        hint: 'Think of the special word you learnt for this idea.',
      };
    case 'NUMERIC': {
      const withNumber = facts.filter((x) => x.numeric);
      if (!withNumber.length) return null;
      const nf = withNumber[index % withNumber.length]!;
      const numeric = nf.numeric!;
      return {
        ...base,
        type: 'NUMERIC',
        stem: numeric.question,
        options: [],
        answerKey: {
          type: 'NUMERIC',
          value: numeric.value,
          tolerance: 0,
          ...(numeric.unit ? { unit: numeric.unit } : {}),
        },
        explanation: `The answer is ${numeric.value}${numeric.unit ? ` ${numeric.unit}` : ''}. ${nf.explanation}`,
        hint: 'Recall the number from your lessons.',
      };
    }
    case 'MULTIPLE_SELECT': {
      const others = facts.filter((x) => x !== f);
      if (others.length < 2) return null;
      const g = others[index % others.length]!;
      const h = others[(index + 1) % others.length]!;
      const trueLabels = [f.trueStatement, g.trueStatement];
      const labels = shuffle(rng, [...trueLabels, h.falseStatement, f.falseStatement]);
      return {
        ...base,
        type: 'MULTIPLE_SELECT',
        stem: 'Which of these statements are true? Select all that apply.',
        options: labels.map((label, i) => ({ key: KEYS[i]!, label })),
        answerKey: {
          type: 'MULTIPLE_SELECT',
          correct: trueLabels.map((l) => KEYS[labels.indexOf(l)]!).sort(),
          partialCredit: false,
        },
        explanation: `True: ${trueLabels.join(' ')} False: ${h.falseStatement} ${f.falseStatement}`,
        hint: 'Check each statement on its own.',
      };
    }
    case 'MATCH': {
      const picked: Fact[] = [];
      for (let i = 0; i < facts.length && picked.length < 3; i++) {
        const c = facts[(index + i) % facts.length]!;
        if (!picked.some((p) => p.term === c.term || p.match === c.match)) picked.push(c);
      }
      if (picked.length < 2) return null;
      const leftKeys = ['A', 'B', 'C'].slice(0, picked.length);
      const rightKeys = ['P', 'Q', 'R'].slice(0, picked.length);
      const rightOrder = shuffle(
        rng,
        picked.map((_, i) => i),
      );
      const pairs: Record<string, string> = {};
      picked.forEach((_, i) => (pairs[leftKeys[i]!] = rightKeys[rightOrder.indexOf(i)]!));
      return {
        ...base,
        type: 'MATCH',
        stem: 'Match each item on the left with the correct description on the right.',
        options: [
          ...picked.map((p, i) => ({ key: leftKeys[i]!, label: p.term, side: 'LEFT' as const })),
          ...rightOrder.map((pi, ri) => ({
            key: rightKeys[ri]!,
            label: picked[pi]!.match,
            side: 'RIGHT' as const,
          })),
        ],
        answerKey: { type: 'MATCH', pairs },
        explanation: picked.map((p) => `${p.term}: ${p.match.toLowerCase()}.`).join(' '),
        hint: 'Start with the pair you are most sure about.',
      };
    }
  }
}

/** Generates up to `spec.count` questions (fewer if the fact bank cannot support more variety). */
export function generateMockQuestions(spec: GenerationSpec): AiGeneratedQuestion[] {
  const rng = seededRng(spec.seed);
  const out: AiGeneratedQuestion[] = [];
  if (isMathsSubject(spec.subjectCode, spec.subjectName)) {
    const used = new Set<string>();
    for (let i = 0; i < spec.count; i++) out.push(mathsQuestion(spec, rng, i, used));
    return out;
  }
  const facts = relevantFacts(
    spec.subjectCode,
    spec.subjectName,
    `${spec.chapterTitle} ${spec.topicTitle}`,
  );
  if (!facts.length) return out;
  for (let i = 0; i < spec.count; i++) {
    const q = factQuestion(spec, rng, i, facts);
    if (q) out.push(q);
  }
  return out;
}
