import { describe, expect, it } from 'vitest';
import {
  DIFFICULTIES,
  QUESTION_TYPES,
  type Difficulty,
  type QuestionType,
} from '@/shared/constants';
import {
  aiGeneratedQuestionSchema,
  type AiGeneratedQuestion,
  type QuestionResponse,
} from '@/shared/validation';
import { evaluateAnswer } from '@/server/modules/questions/domain/answer-evaluator';
import {
  evaluateExpression,
  findExpressions,
  parseNumberLabel,
} from '@/server/modules/ai/domain/arithmetic';
import { FACTS } from '@/server/modules/ai/domain/fact-bank';
import {
  checkGeneratedQuestion,
  extractQuestionItems,
  validateGeneratedItem,
  verifyArithmetic,
} from '@/server/modules/ai/domain/generation-checks';
import { generateMockQuestions } from '@/server/modules/ai/domain/mock-generator';
import type { GenerationSpec } from '@/server/modules/ai/domain/specs';
import {
  mockTutorReply,
  revealsAnswer,
  sanitiseTutorReply,
} from '@/server/modules/ai/domain/tutor-text';

describe('evaluateExpression (safe arithmetic parser)', () => {
  it.each([
    ['12 + 7', 19],
    ['45 - 18', 27],
    ['8 × 7', 56],
    ['36 ÷ 4', 9],
    ['$36 \\div 4$', 9],
    ['$(12 + 8) \\times 3$', 60],
    ['2 + 3 * 4', 14],
    ['(2 + 3) * 4', 20],
    ['-3 + 5', 2],
    ['1.5 * 2', 3],
    ['10 / 4', 2.5],
  ])('%s = %s', (expr, value) => expect(evaluateExpression(expr)?.value).toBe(value));

  it.each(['1 / 0', '2 +', '(1 + 2', 'abc', 'process.exit()', '2 ** 3', ''])('rejects %s', (expr) =>
    expect(evaluateExpression(expr)).toBeNull(),
  );

  it('counts operators so bare numbers are not treated as expressions', () => {
    expect(evaluateExpression('42')?.operators).toBe(0);
    expect(findExpressions('What is $12 + 7$?')).toHaveLength(1);
    expect(findExpressions('Which number is 42?')).toHaveLength(0);
    expect(findExpressions('True or false: $3 + 4 = 7$')[0]?.value).toBe(7);
  });

  it('parses numeric labels', () => {
    expect(parseNumberLabel('$12$')).toBe(12);
    expect(parseNumberLabel('1,000')).toBe(1000);
    expect(parseNumberLabel('12 apples')).toBeNull();
  });
});

const base = {
  explanation: 'Add them.',
  hint: 'Count on.',
  difficulty: 'EASY' as const,
  learningObjective: 'Add numbers',
  suggestedMarks: 1,
};

describe('deterministic checks', () => {
  it('verifies arithmetic answers for NUMERIC, FILL_BLANK, SINGLE_CHOICE and TRUE_FALSE', () => {
    const good: AiGeneratedQuestion = {
      ...base,
      type: 'NUMERIC',
      stem: 'Calculate $12 + 7$.',
      options: [],
      answerKey: { type: 'NUMERIC', value: 19, tolerance: 0 },
    };
    expect(verifyArithmetic(good)).toEqual([]);
    expect(
      verifyArithmetic({ ...good, answerKey: { type: 'NUMERIC', value: 18, tolerance: 0 } }),
    ).toHaveLength(1);

    const sc: AiGeneratedQuestion = {
      ...base,
      type: 'SINGLE_CHOICE',
      stem: 'What is $8 \\times 7$?',
      options: [
        { key: 'A', label: '54' },
        { key: 'B', label: '56' },
      ],
      answerKey: { type: 'SINGLE_CHOICE', correct: 'A' },
    };
    expect(verifyArithmetic(sc)).toHaveLength(1);
    expect(verifyArithmetic({ ...sc, answerKey: { type: 'SINGLE_CHOICE', correct: 'B' } })).toEqual(
      [],
    );

    const tf: AiGeneratedQuestion = {
      ...base,
      type: 'TRUE_FALSE',
      stem: 'True or false: $45 - 18 = 27$',
      options: [],
      answerKey: { type: 'TRUE_FALSE', correct: false },
    };
    expect(verifyArithmetic(tf)).toHaveLength(1);
    expect(verifyArithmetic({ ...tf, answerKey: { type: 'TRUE_FALSE', correct: true } })).toEqual(
      [],
    );

    const fb: AiGeneratedQuestion = {
      ...base,
      type: 'FILL_BLANK',
      stem: 'Fill in the blank: $36 \\div 4 =$ ____',
      options: [],
      answerKey: { type: 'FILL_BLANK', blanks: [{ accepted: ['8'], caseSensitive: false }] },
    };
    expect(verifyArithmetic(fb)).toHaveLength(1);
  });

  it('skips verification when the stem has other numbers (word problems)', () => {
    const q: AiGeneratedQuestion = {
      ...base,
      type: 'NUMERIC',
      stem: 'What is 3/4 of 12?',
      options: [],
      answerKey: { type: 'NUMERIC', value: 9, tolerance: 0 },
    };
    expect(verifyArithmetic(q)).toEqual([]);
  });

  it('rejects wrong type, duplicate labels and all-correct multiple select', () => {
    const q: AiGeneratedQuestion = {
      ...base,
      type: 'MULTIPLE_SELECT',
      stem: 'Pick the even numbers.',
      options: [
        { key: 'A', label: '2' },
        { key: 'B', label: '2' },
      ],
      answerKey: { type: 'MULTIPLE_SELECT', correct: ['A', 'B'], partialCredit: false },
    };
    const problems = checkGeneratedQuestion(q, { requestedType: 'SINGLE_CHOICE', isMaths: true });
    expect(problems.join(' ')).toMatch(/Expected a SINGLE_CHOICE/);
    expect(problems.join(' ')).toMatch(/unique/);
    expect(problems.join(' ')).toMatch(/incorrect/);
  });

  it('extracts JSON from fenced responses and reports schema errors', () => {
    expect(extractQuestionItems('Here you go:\n```json\n{"questions":[{"a":1}]}\n```')).toEqual([
      { a: 1 },
    ]);
    expect(extractQuestionItems('not json')).toBeNull();
    const v = validateGeneratedItem({ type: 'NUMERIC', stem: 'x' });
    expect(v.ok).toBe(false);
  });
});

function sampleResponse(q: AiGeneratedQuestion): QuestionResponse {
  const k = q.answerKey;
  switch (k.type) {
    case 'SINGLE_CHOICE':
      return { type: 'SINGLE_CHOICE', optionKey: k.correct };
    case 'MULTIPLE_SELECT':
      return { type: 'MULTIPLE_SELECT', optionKeys: k.correct };
    case 'TRUE_FALSE':
      return { type: 'TRUE_FALSE', value: k.correct };
    case 'FILL_BLANK':
      return { type: 'FILL_BLANK', values: k.blanks.map((b) => b.accepted[0]!) };
    case 'NUMERIC':
      return { type: 'NUMERIC', value: String(k.value) };
    case 'MATCH':
      return { type: 'MATCH', pairs: k.pairs };
  }
}

/** Independently recomputes the answer of a generated maths question from its content. */
function independentlyCorrect(q: AiGeneratedQuestion): boolean {
  const k = q.answerKey;
  if (k.type === 'MULTIPLE_SELECT') {
    const target = Number(/\$(\d+)\$/.exec(q.stem)![1]);
    return q.options.every(
      (o) => (evaluateExpression(o.label)!.value === target) === k.correct.includes(o.key),
    );
  }
  if (k.type === 'MATCH') {
    return Object.entries(k.pairs).every(([l, r]) => {
      const left = evaluateExpression(q.options.find((o) => o.key === l)!.label)!.value;
      return left === Number(q.options.find((o) => o.key === r)!.label);
    });
  }
  const expr = findExpressions(q.stem)[0]!;
  if (k.type === 'TRUE_FALSE') {
    const claimed = Number(/=\s*(-?\d+)\$/.exec(q.stem)![1]);
    return (expr.value === claimed) === k.correct;
  }
  if (k.type === 'NUMERIC') return k.value === expr.value;
  if (k.type === 'FILL_BLANK') return Number(k.blanks[0]!.accepted[0]) === expr.value;
  return Number(q.options.find((o) => o.key === k.correct)!.label) === expr.value;
}

describe('mock generator', () => {
  const spec = (
    type: QuestionType,
    difficulty: Difficulty,
    gradeLevel: number,
    subjectCode = 'MATH',
  ): GenerationSpec => ({
    subjectCode,
    subjectName: subjectCode === 'MATH' ? 'Mathematics' : 'Science',
    gradeLevel,
    chapterTitle: subjectCode === 'MATH' ? 'Operations' : 'Plants and Water',
    topicTitle: subjectCode === 'MATH' ? 'Mixed operations' : 'Parts of a plant',
    difficulty,
    type,
    count: 6,
    seed: `${type}:${difficulty}:${gradeLevel}:${subjectCode}`,
  });

  for (const type of QUESTION_TYPES)
    for (const difficulty of DIFFICULTIES)
      for (const grade of [2, 5, 9])
        it(`maths ${type} ${difficulty} grade ${grade}: valid, verified and correct`, () => {
          const qs = generateMockQuestions(spec(type, difficulty, grade));
          expect(qs).toHaveLength(6);
          for (const q of qs) {
            expect(aiGeneratedQuestionSchema.safeParse(q).success).toBe(true);
            expect(checkGeneratedQuestion(q, { requestedType: type, isMaths: true })).toEqual([]);
            expect(evaluateAnswer(q.answerKey, sampleResponse(q)).isCorrect).toBe(true);
            expect(independentlyCorrect(q)).toBe(true);
          }
        });

  for (const type of QUESTION_TYPES)
    it(`science ${type}: built only from the verified fact bank`, () => {
      const qs = generateMockQuestions(spec(type, 'MEDIUM', 5, 'SCI'));
      expect(qs.length).toBeGreaterThan(0);
      for (const q of qs) {
        expect(aiGeneratedQuestionSchema.safeParse(q).success).toBe(true);
        expect(checkGeneratedQuestion(q, { requestedType: type, isMaths: false })).toEqual([]);
      }
    });

  it('is deterministic for the same seed', () => {
    expect(generateMockQuestions(spec('NUMERIC', 'HARD', 5))).toEqual(
      generateMockQuestions(spec('NUMERIC', 'HARD', 5)),
    );
  });

  it('fact bank entries are internally consistent', () => {
    for (const f of FACTS) {
      expect(f.distractors).not.toContain(f.answer);
      expect(new Set([f.answer, ...f.distractors]).size).toBe(4);
      expect(f.blank.text).toContain('____');
    }
  });
});

describe('tutor text', () => {
  it('sanitises links, e-mails and phone numbers and caps length', () => {
    const s = sanitiseTutorReply(
      'See [this page](https://evil.example/x) or https://foo.com, mail me at kid@example.com or call +91 98765 43210. Also visit games.com now.',
    );
    expect(s).not.toMatch(/https?:|@|98765|\.com/);
    expect(s).toContain('this page');
    expect(sanitiseTutorReply('a. '.repeat(1000)).length).toBeLessThanOrEqual(1201);
  });

  it('keeps ordinary maths intact', () => {
    expect(sanitiseTutorReply('12 + 7 = 19. What is 3.5 × 2?')).toBe(
      '12 + 7 = 19. What is 3.5 × 2?',
    );
  });

  it('detects hint replies that leak the answer', () => {
    const options = [
      { key: 'A', label: 'Mercury' },
      { key: 'B', label: 'Venus' },
    ];
    const key = { type: 'SINGLE_CHOICE' as const, correct: 'A' };
    expect(
      revealsAnswer('The answer is Mercury!', key, options, 'Which planet is closest to the Sun?'),
    ).toBe(true);
    expect(
      revealsAnswer('Pick option A.', key, options, 'Which planet is closest to the Sun?'),
    ).toBe(true);
    expect(
      revealsAnswer(
        'Think about the order of the planets.',
        key,
        options,
        'Which planet is closest to the Sun?',
      ),
    ).toBe(false);
    const num = { type: 'NUMERIC' as const, value: 19, tolerance: 0 };
    expect(revealsAnswer('It equals 19.', num, [], 'Calculate $12 + 7$.')).toBe(true);
    expect(revealsAnswer('Add 2 and 7 first.', num, [], 'Calculate $12 + 7$.')).toBe(false);
  });

  it('mock tutor hint never states the answer and uses one calm style for every level', () => {
    for (const grade of [2, 5, 9]) {
      const reply = mockTutorReply({
        mode: 'hint',
        gradeLevel: grade,
        subjectName: 'Mathematics',
        topicTitle: 'Addition',
        message: 'help',
        question: { stem: 'Calculate $12 + 7$.', type: 'NUMERIC', options: [] },
      });
      expect(reply).not.toMatch(/19/);
      expect(reply).toMatch(/\?$/);
    }
    expect(
      mockTutorReply({
        mode: 'explain',
        gradeLevel: 2,
        subjectName: null,
        topicTitle: null,
        message: 'x',
        question: null,
      }),
    ).toMatch(/reason/);
    expect(
      mockTutorReply({
        mode: 'explain',
        gradeLevel: 9,
        subjectName: null,
        topicTitle: null,
        message: 'x',
        question: null,
      }),
    ).toMatch(/reason/);
  });
});
