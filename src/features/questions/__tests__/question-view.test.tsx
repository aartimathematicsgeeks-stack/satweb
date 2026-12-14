import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { AnswerRevealDto, StudentQuestionDto } from '@/shared/types';
import { QuestionView, formatCorrectAnswer } from '../question-view';

const q: StudentQuestionDto = {
  questionId: '00000000-0000-4000-8000-000000000001',
  versionId: '00000000-0000-4000-8000-000000000002',
  type: 'SINGLE_CHOICE',
  format: 'TEXT',
  difficulty: 'EASY',
  stem: 'Which is the largest?',
  options: [
    { key: 'A', label: 'Two', imageUrl: null, side: null },
    { key: 'B', label: 'Nine', imageUrl: null, side: null },
  ],
  assets: [],
  marks: 1,
  expectedTimeSec: 30,
  hasHint: false,
  blankCount: 0,
  unit: null,
  topic: { id: 't', title: 'Comparing numbers' },
};

describe('QuestionView', () => {
  it('emits a single-choice response when an option is chosen', async () => {
    const onChange = vi.fn();
    render(<QuestionView question={q} response={null} onChange={onChange} />);
    await userEvent.click(screen.getByRole('radio', { name: 'Option B: Nine' }));
    expect(onChange).toHaveBeenCalledWith({ type: 'SINGLE_CHOICE', optionKey: 'B' });
  });

  it('does not emit changes when disabled', async () => {
    const onChange = vi.fn();
    render(<QuestionView question={q} response={null} onChange={onChange} disabled />);
    await userEvent.click(screen.getByRole('radio', { name: 'Option A: Two' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('shows correctness and the explanation only when a reveal is provided', () => {
    const { rerender } = render(
      <QuestionView question={q} response={{ type: 'SINGLE_CHOICE', optionKey: 'A' }} />,
    );
    expect(screen.queryByText(/Correct answer/)).not.toBeInTheDocument();
    const reveal: AnswerRevealDto = {
      isCorrect: false,
      scoreFraction: 0,
      correctAnswer: { type: 'SINGLE_CHOICE', correct: 'B' },
      explanation: 'Nine is more than two.',
      explanationAssets: [],
    };
    rerender(
      <QuestionView
        question={q}
        response={{ type: 'SINGLE_CHOICE', optionKey: 'A' }}
        reveal={reveal}
      />,
    );
    expect(screen.getByText('Correct answer: B. Nine')).toBeInTheDocument();
    expect(screen.getByText('Nine is more than two.')).toBeInTheDocument();
  });

  it('renders math with KaTeX', () => {
    render(
      <QuestionView question={{ ...q, stem: 'What is $\\frac{1}{2}$ of 8?' }} response={null} />,
    );
    expect(document.querySelector('.katex')).not.toBeNull();
  });

  it('formats correct answers for review', () => {
    expect(formatCorrectAnswer({ type: 'SINGLE_CHOICE', correct: 'B' }, q.options)).toBe('B. Nine');
    expect(formatCorrectAnswer({ type: 'NUMERIC', value: 3.5, tolerance: 0, unit: 'cm' }, [])).toBe(
      '3.5 cm',
    );
  });
});
