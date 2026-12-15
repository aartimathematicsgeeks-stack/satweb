import { describe, expect, it } from 'vitest';
import { removeEmDashes, removeEmDashesDeep } from '@/shared/copy/dashes';

const cases: [string, string, string][] = [
  // [rule, before, after]
  ['no dash: unchanged', 'Scores 400–1600, November 9–15.', 'Scores 400–1600, November 9–15.'],
  ['empty table cell', '—', 'n/a'],
  ['digit range', 'Pages 5—10', 'Pages 5–10'],
  ['sign-off at line start', '— The SATGenius team', 'The SATGenius team'],
  ['decoration at both ends', '— End of paper —', 'End of paper'],
  ['title label', 'Mock Test 1 — SAT Math', 'Mock Test 1: SAT Math'],
  [
    'title label (exam)',
    'Practice Test 1 — Math module drill (adaptive pattern)',
    'Practice Test 1: Math module drill (adaptive pattern)',
  ],
  [
    'list item label',
    'Correction — edit your name at any time.',
    'Correction: edit your name at any time.',
  ],
  [
    'quoted label',
    '"Dull" — something that does not shine.',
    '"Dull": something that does not shine.',
  ],
  [
    'quoted label ending in ?',
    '"did they?" — a negative statement.',
    '"did they?": a negative statement.',
  ],
  ['yes/no answer', 'No — space is a vacuum.', 'No, space is a vacuum.'],
  ['conjunction', 'You stay informed — and in control.', 'You stay informed, and in control.'],
  [
    'negation',
    'Independent practice paper — not affiliated with the College Board.',
    'Independent practice paper, not affiliated with the College Board.',
  ],
  [
    'soft link word',
    'A cube has 6 faces — just like a dice.',
    'A cube has 6 faces, just like a dice.',
  ],
  [
    'new clause (pronoun)',
    'An improper fraction is not wrong — it is just another way.',
    'An improper fraction is not wrong. It is just another way.',
  ],
  [
    'new clause (imperative)',
    'Some fields need attention — see the highlighted items.',
    'Some fields need attention. See the highlighted items.',
  ],
  [
    'question after aux verb',
    'Try replacing the blank with "it is" — does it make sense?',
    'Try replacing the blank with "it is". Does it make sense?',
  ],
  [
    'wh-question after a choice',
    'Metals or non-metals — which conduct?',
    'Metals or non-metals: which conduct?',
  ],
  [
    'elaboration (default colon)',
    'A ramp is a sloping surface — an inclined plane.',
    'A ramp is a sloping surface: an inclined plane.',
  ],
  [
    'paired aside',
    'The Earth takes about 365 days — one year — to go around the Sun.',
    'The Earth takes about 365 days (one year) to go around the Sun.',
  ],
  [
    'paired aside with a list',
    'A simple loop — learn, practice, test — and you follow along.',
    'A simple loop (learn, practice, test), and you follow along.',
  ],
  [
    'paired aside inside brackets',
    'Some (we think — and say — rightly) do.',
    'Some (we think, and say, rightly) do.',
  ],
  [
    'count after a list',
    'It checks 49, 26, 84 — 3 comparisons.',
    'It checks 49, 26, 84 (3 comparisons).',
  ],
  [
    'count after a colon',
    'Rows with marks > 87: none — 0 rows.',
    'Rows with marks > 87: none (0 rows).',
  ],
  ['bare count after a colon', 'WHERE city = Goa: Kabir — 1.', 'WHERE city = Goa: Kabir (1).'],
  ['label/value pairs', 'The results: Car — 19; Train — 4.', 'The results: Car: 19; Train: 4.'],
  [
    'sentence already has a colon',
    'Grouping: ones, thousands, millions — groups of three digits.',
    'Grouping: ones, thousands, millions (groups of three digits).',
  ],
  ['no spaces around the dash', 'Lesson complete—great job!', 'Lesson complete: great job!'],
  [
    'several sentences',
    'Keep going — you can do it. One more — and done.',
    'Keep going: you can do it. One more, and done.',
  ],
  ['multi-line text keeps lines', 'Line one — and more\n— Signed', 'Line one, and more\nSigned'],
];

describe('removeEmDashes', () => {
  it.each(cases)('%s', (_, before, after) => {
    expect(removeEmDashes(before)).toBe(after);
    expect(removeEmDashes(after)).toBe(after); // idempotent
    expect(after).not.toContain('—');
  });

  it('never alters maths', () => {
    expect(removeEmDashes('You have eaten $\\frac{2}{4}$ — which is half!')).toBe(
      'You have eaten $\\frac{2}{4}$, which is half!',
    );
    expect(removeEmDashes('$3.45 \\times 10^{6}$ — the point moves 6 places.')).toBe(
      '$3.45 \\times 10^{6}$: the point moves 6 places.',
    );
    // Dashes, minus signs and "--" inside $…$, $$…$$, \(…\) and \[…\] are left exactly as they are.
    const maths = 'Solve $a — b$ and $$x--y$$ then \\(p — q\\) and \\[r—s\\] — done.';
    expect(removeEmDashes(maths)).toBe(
      'Solve $a — b$ and $$x--y$$ then \\(p — q\\) and \\[r—s\\]: done.',
    );
  });

  it('leaves text without an em dash untouched, including en dashes and hyphens', () => {
    for (const s of ['fast – quick', 'x - y', 'well-known', '--flag', ''])
      expect(removeEmDashes(s)).toBe(s);
  });
});

describe('removeEmDashesDeep', () => {
  it('rewrites string values only, never keys', () => {
    const before = {
      'a—key': 'Chew slowly — digestion starts in your mouth.',
      list: ['Lever — see-saw', 3, null, { text: 'No — the wall did not move.' }],
      flag: true,
    };
    expect(removeEmDashesDeep(before)).toEqual({
      'a—key': 'Chew slowly: digestion starts in your mouth.',
      list: ['Lever: see-saw', 3, null, { text: 'No, the wall did not move.' }],
      flag: true,
    });
  });
});
