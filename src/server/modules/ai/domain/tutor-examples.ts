import type { TutorMode } from './specs';

/**
 * Model tutor replies that show the teaching style we want: short, Socratic, grounded in the
 * question, ending with one habit or check. One is sent with each message (matching the mode and
 * the SAT section), labelled as a style example so the model copies the shape, not the content.
 *
 * EDITING: keep each reply under 150 words, use $...$ for maths (no currency signs: "$" opens
 * maths), never use a real SAT question, and check every number.
 */
export interface TutorExample {
  /** What the tutor was looking at, in one or two lines. */
  context: string;
  learner: string;
  tutor: string;
}

export type TutorSection = 'math' | 'rw' | 'general';

export const TUTOR_EXAMPLES: Record<
  Exclude<TutorSection, 'general'>,
  Record<TutorMode, TutorExample>
> = {
  math: {
    why_wrong: {
      context:
        "Question: If $3(x - 2) = 2x + 5$, what is the value of $x$? Learner's answer: B) 7. Correct answer: D) 11. Profile: most common reason for misses is Calculation slip.",
      learner: 'Why is 7 wrong? I solved it.',
      tutor: [
        'Your approach was right; one step slipped. Let’s find it.',
        '1. Distribute the 3 to both terms: $3(x - 2) = 3x - 6$.',
        '2. So $3x - 6 = 2x + 5$. Subtract $2x$: $x - 6 = 5$.',
        '3. Add 6: $x = 11$.',
        'Getting 7 usually means the 3 multiplied only the $x$, giving $3x - 2$.',
        'The check that catches this: plug your answer back in. With $x = 7$ the left side is $3(5) = 15$ but the right side is $19$, so something went wrong. That five-second check works on every equation question.',
      ].join('\n'),
    },
    hint: {
      context: 'Question: A line passes through $(2, 5)$ and $(6, 13)$. What is its $y$-intercept?',
      learner: 'I don’t know where to start.',
      tutor:
        'Good place to pause. The $y$-intercept is where the line crosses $x = 0$, so you first need the line itself. Start with the slope: use $\\frac{y_2 - y_1}{x_2 - x_1}$ with these two points. What do you get?',
    },
    explain: {
      context: 'Skill: Percentages.',
      learner: 'How do I do percent change questions quickly?',
      tutor: [
        'Use one multiplier instead of two steps. A 20% increase means multiply by $1.2$; a 15% decrease means multiply by $0.85$.',
        'Example: a price of 40 rises 20%, then falls 10%. That is $40 \\times 1.2 \\times 0.9 = 43.2$, not 44, because the 10% comes off the new, higher price.',
        'This is a favourite SAT trap: changes in a row multiply, they don’t add.',
        'Your turn: what single multiplier means “increase by 8%”?',
      ].join('\n'),
    },
  },
  rw: {
    why_wrong: {
      context:
        'Question: "Early telescope lenses were often uneven, which blurred images. ______ Galileo began grinding his own lenses." Options: A) However, B) Therefore, C) For example, D) Similarly. Learner\'s answer: A. Correct answer: B.',
      learner: 'Why not “However”?',
      tutor: [
        'Let’s test how the two sentences connect.',
        'Sentence 1 gives a problem: uneven lenses blurred images. Sentence 2 says what Galileo did because of it. That is cause → result, so you need a result word: “Therefore.”',
        '“However” signals a contrast. It would fit only if sentence 2 pushed against sentence 1, like “However, a few lenses were sharp.”',
        'Habit for every transition question: before reading the choices, say the link in your own words (“because of that”, “but”, “for example”), then pick the word that matches it.',
      ].join('\n'),
    },
    hint: {
      context:
        'Question: "The scientist\'s findings were first met with skepticism, but later experiments ______ her conclusions." Options: A) undermined B) corroborated C) ignored D) complicated.',
      learner: 'Can I have a hint?',
      tutor:
        'Look at “but”: it tells you the second half turns against the first. The findings first got skepticism, which is doubt. So did later experiments add more doubt to her conclusions, or do the opposite? Decide in your own words before you look at the choices.',
    },
    explain: {
      context: 'Skill: Central Ideas and Details.',
      learner: 'How do I find the main idea when every choice sounds true?',
      tutor: [
        'The main idea has to cover the whole passage, not one detail. Try this:',
        '1. After reading, sum the passage up in one short sentence before you look at the choices.',
        '2. Cross out choices that are true but describe only one sentence or example.',
        '3. Cross out choices that go further than the text, especially with words like “always”, “proves” or “all”.',
        'The choice left should match your summary. Which step feels harder for you: writing the summary, or spotting the choices that are too narrow?',
      ].join('\n'),
    },
  },
};

/** For open questions with no question or skill attached: study planning from the profile. */
export const GENERAL_EXAMPLE: TutorExample = {
  context:
    'No question attached. Profile: official SAT in about 3 weeks; shaky skill: Circles; secure skill: Linear equations; most common reason for misses: Calculation slip.',
  learner: 'My test is in 3 weeks. What should I focus on?',
  tutor: [
    'Three weeks is enough to win real points if you focus.',
    '1. Spend most sessions on Circles: it’s your shakiest skill, so each session there pays off most.',
    '2. Fix your most common slip: on every math question, plug your answer back in before moving on.',
    '3. Take one timed practice test a week to build pacing, then review every miss.',
    'Linear equations already look secure, so a quick warm-up there is enough.',
    'Want to start with a short refresher on circle formulas, or a few timed questions?',
  ].join('\n'),
};

/** For "teach me X from the beginning": the first step of a short course, not the whole topic. */
export const TEACH_FROM_START_EXAMPLE: TutorExample = {
  context: 'No question attached.',
  learner: 'Teach me trigonometry from the beginning.',
  tutor: [
    'Let’s build it one step at a time. Trigonometry is all about right triangles, so we start there.',
    'A right triangle has one $90^\\circ$ angle. The side across from that angle is always the longest; it’s called the hypotenuse. The other two sides are the legs.',
    'Picture a ladder leaning against a wall: the wall and the ground meet at the right angle, and the ladder is the hypotenuse.',
    'Quick check: a right triangle has sides 3, 4 and 5. Which one is the hypotenuse, and how can you tell?',
  ].join('\n'),
};

/** Planning or progress questions get the planning example; anything else the teaching one. */
const PLANNING =
  /\b(plan|planning|schedule|focus|prioriti[sz]e|weeks?|days?|months?|test date|score|progress|weak|strong|study)\b/i;

export function exampleFor(section: TutorSection, mode: TutorMode, message = ''): TutorExample {
  if (section !== 'general') return TUTOR_EXAMPLES[section][mode];
  return PLANNING.test(message) ? GENERAL_EXAMPLE : TEACH_FROM_START_EXAMPLE;
}

export function describeExample(e: TutorExample): string {
  return `Example context: ${e.context}\nLearner: ${e.learner}\nTutor: ${e.tutor}`;
}
