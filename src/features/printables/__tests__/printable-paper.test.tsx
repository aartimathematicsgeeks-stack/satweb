import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { PrintablePaperDto, StudentQuestionDto } from '@/shared/types';
import { brand } from '@/lib/config';
import { EXAM_DISCLAIMER, PrintablePaper } from '../printable-paper';

let n = 0;
function question(over: Partial<StudentQuestionDto>): StudentQuestionDto {
  n++;
  return {
    questionId: `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`,
    versionId: `10000000-0000-4000-8000-${String(n).padStart(12, '0')}`,
    type: 'SINGLE_CHOICE',
    format: 'TEXT',
    difficulty: 'EASY',
    stem: 'Stem',
    options: [],
    assets: [],
    marks: 1,
    expectedTimeSec: 60,
    hasHint: false,
    blankCount: 0,
    unit: null,
    topic: { id: 't', title: 'Topic' },
    ...over,
  };
}
const opt = (key: string, label: string, side: 'LEFT' | 'RIGHT' | null = null) => ({
  key,
  label,
  imageUrl: null,
  side,
});

const paper: PrintablePaperDto = {
  kind: 'EXAM',
  title: 'Fractions Mock',
  subtitle: 'Mock test',
  className: 'Digital SAT',
  subjectName: 'Math',
  durationMinutes: 30,
  totalMarks: 12,
  instructions: 'Answer all questions.',
  seed: 'abc123',
  studentName: null,
  generatedAt: '2026-11-14T10:00:00.000Z',
  sections: [
    {
      title: 'Part A',
      instructions: 'Choose one option.',
      questions: [
        {
          number: 1,
          marks: 2,
          negativeMarks: 1,
          question: question({
            stem: 'Which is largest?',
            options: [opt('A', 'Two'), opt('B', 'Nine')],
          }),
        },
        {
          number: 2,
          marks: 2,
          negativeMarks: 0,
          question: question({
            type: 'MULTIPLE_SELECT',
            stem: 'Pick the even numbers',
            options: [opt('A', '2'), opt('B', '3'), opt('C', '4')],
          }),
        },
        {
          number: 3,
          marks: 1,
          negativeMarks: 0,
          question: question({ type: 'TRUE_FALSE', stem: 'Seven is prime.' }),
        },
      ],
    },
    {
      title: 'Part B',
      instructions: null,
      questions: [
        {
          number: 4,
          marks: 2,
          negativeMarks: 0,
          question: question({
            type: 'FILL_BLANK',
            stem: 'Two halves make ___ and ___',
            blankCount: 2,
          }),
        },
        {
          number: 5,
          marks: 2,
          negativeMarks: 0,
          question: question({ type: 'NUMERIC', stem: 'How long is the rope?', unit: 'cm' }),
        },
        {
          number: 6,
          marks: 3,
          negativeMarks: 0,
          question: question({
            type: 'MATCH',
            stem: 'Match the animal to its home',
            options: [
              opt('1', 'Bee', 'LEFT'),
              opt('2', 'Dog', 'LEFT'),
              opt('A', 'Kennel', 'RIGHT'),
              opt('B', 'Hive', 'RIGHT'),
            ],
          }),
        },
      ],
    },
  ],
  answerKey: [
    {
      number: 1,
      correctAnswer: { type: 'SINGLE_CHOICE', correct: 'B' },
      explanation: 'Nine > two.',
      explanationAssets: [
        { url: 'https://cdn.test/why.svg', alt: 'Worked figure', role: 'EXPLANATION' },
      ],
    },
    {
      number: 2,
      correctAnswer: { type: 'MULTIPLE_SELECT', correct: ['A', 'C'], partialCredit: false },
      explanation: null,
      explanationAssets: [],
    },
    {
      number: 3,
      correctAnswer: { type: 'TRUE_FALSE', correct: true },
      explanation: null,
      explanationAssets: [],
    },
    {
      number: 4,
      correctAnswer: {
        type: 'FILL_BLANK',
        blanks: [
          { accepted: ['one'], caseSensitive: false },
          { accepted: ['whole'], caseSensitive: false },
        ],
      },
      explanation: null,
      explanationAssets: [],
    },
    {
      number: 5,
      correctAnswer: { type: 'NUMERIC', value: 12, tolerance: 0, unit: 'cm' },
      explanation: null,
      explanationAssets: [],
    },
    {
      number: 6,
      correctAnswer: { type: 'MATCH', pairs: { '1': 'B', '2': 'A' } },
      explanation: 'Bees live in hives.',
      explanationAssets: [],
    },
  ],
};

describe('PrintablePaper', () => {
  it('renders the header, sections and all six question types for pen and paper', () => {
    render(<PrintablePaper paper={paper} includeAnswers={false} />);
    expect(screen.getByText(brand.productName)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Fractions Mock' })).toBeInTheDocument();
    expect(screen.getByText(/Digital SAT · Math · Time: 30 min · 6 questions/)).toBeInTheDocument();
    expect(screen.getByText(/Name:/)).toBeInTheDocument();
    expect(screen.getByText(/Date:/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Part A' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Part B' })).toBeInTheDocument();
    expect(screen.getAllByText(EXAM_DISCLAIMER).length).toBeGreaterThan(0);

    // Single choice: lettered options, negative marking shown.
    const q1 = screen.getByTestId('print-q-1');
    expect(within(q1).getByText('Which is largest?')).toBeInTheDocument();
    expect(within(q1).getByText('A.')).toBeInTheDocument();
    expect(within(q1).getByText('Nine')).toBeInTheDocument();
    expect(within(q1).getByText(/2 marks, −1 if wrong/)).toBeInTheDocument();
    // Multiple select.
    expect(
      within(screen.getByTestId('print-q-2')).getByText('Tick all that apply.'),
    ).toBeInTheDocument();
    // True/false: two boxes.
    const q3 = screen.getByTestId('print-q-3');
    expect(within(q3).getByText('True')).toBeInTheDocument();
    expect(within(q3).getByText('False')).toBeInTheDocument();
    // Fill in the blanks: one line per blank.
    const q4 = screen.getByTestId('print-q-4');
    expect(within(q4).getByText('(1)')).toBeInTheDocument();
    expect(within(q4).getByText('(2)')).toBeInTheDocument();
    // Numeric: answer box with unit.
    const q5 = screen.getByTestId('print-q-5');
    expect(within(q5).getByLabelText('Answer box')).toBeInTheDocument();
    expect(within(q5).getByText('cm')).toBeInTheDocument();
    // Match: two columns.
    const q6 = screen.getByTestId('print-q-6');
    expect(within(q6).getByText('Column A')).toBeInTheDocument();
    expect(within(q6).getByText('Column B')).toBeInTheDocument();
    expect(within(q6).getByText('Hive')).toBeInTheDocument();

    // No interactive controls on paper.
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
    expect(screen.queryAllByRole('textbox')).toHaveLength(0);
  });

  it("pre-prints the child's name when known, otherwise leaves a line to write on", () => {
    const { unmount } = render(
      <PrintablePaper paper={{ ...paper, studentName: 'Asha' }} includeAnswers={false} />,
    );
    expect(screen.getByTestId('print-student-name')).toHaveTextContent('Asha');
    unmount();
    render(<PrintablePaper paper={paper} includeAnswers={false} />);
    expect(screen.queryByTestId('print-student-name')).toBeNull();
  });

  it('leaves out the answer key when switched off', () => {
    render(<PrintablePaper paper={paper} includeAnswers={false} />);
    expect(screen.queryByRole('region', { name: 'Answer key' })).not.toBeInTheDocument();
    expect(screen.queryByText('B. Nine')).not.toBeInTheDocument();
  });

  it('prints the answer key on its own pages, with optional explanations', () => {
    const { rerender } = render(<PrintablePaper paper={paper} includeAnswers />);
    const key = screen.getByRole('region', { name: 'Answer key' });
    expect(key).toHaveClass('printable-answer-key');
    expect(within(key).getByText(/Paper code abc123/)).toBeInTheDocument();
    expect(within(screen.getByTestId('answer-1')).getByText('B. Nine')).toBeInTheDocument();
    expect(within(screen.getByTestId('answer-2')).getByText('A. 2, C. 4')).toBeInTheDocument();
    expect(within(screen.getByTestId('answer-3')).getByText('True')).toBeInTheDocument();
    expect(within(screen.getByTestId('answer-4')).getByText('one, whole')).toBeInTheDocument();
    expect(within(screen.getByTestId('answer-5')).getByText('12 cm')).toBeInTheDocument();
    expect(within(screen.getByTestId('answer-6')).getByText('1 → B, 2 → A')).toBeInTheDocument();
    expect(screen.queryByText('Bees live in hives.')).not.toBeInTheDocument();
    expect(screen.queryByAltText('Worked figure')).not.toBeInTheDocument();

    rerender(<PrintablePaper paper={paper} includeAnswers includeExplanations />);
    expect(screen.getByText('Bees live in hives.')).toBeInTheDocument();
    expect(screen.getByText('Nine > two.')).toBeInTheDocument();
    // Pictures from the worked explanation print with it.
    expect(within(screen.getByTestId('answer-1')).getByAltText('Worked figure')).toHaveAttribute(
      'src',
      'https://cdn.test/why.svg',
    );
  });

  it('labels worksheets with a suggested time and no exam disclaimer', () => {
    render(
      <PrintablePaper
        paper={{ ...paper, kind: 'WORKSHEET', sections: [paper.sections[0]] }}
        includeAnswers={false}
      />,
    );
    expect(screen.getByText('Practice worksheet')).toBeInTheDocument();
    expect(screen.getByText(/Suggested time: 30 min/)).toBeInTheDocument();
    expect(screen.queryByText(EXAM_DISCLAIMER)).not.toBeInTheDocument();
  });
});
