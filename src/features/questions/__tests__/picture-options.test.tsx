import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { StudentQuestionDto } from '@/shared/types';
import { QuestionView, formatCorrectAnswer } from '../question-view';

const img = (k: string) => `https://storage.test/figures/${k}.svg`;
const q: StudentQuestionDto = {
  questionId: '00000000-0000-4000-8000-000000000011',
  versionId: '00000000-0000-4000-8000-000000000012',
  type: 'SINGLE_CHOICE',
  format: 'DIAGRAM',
  difficulty: 'MEDIUM',
  stem: 'Which option shows the mirror image of the given figure?',
  options: ['A', 'B', 'C', 'D'].map((key) => ({ key, label: '', imageUrl: img(key), side: null })),
  assets: [
    {
      url: img('stem'),
      alt: 'A design made of straight lines with a dashed mirror line.',
      role: 'STEM',
    },
  ],
  marks: 1,
  expectedTimeSec: 60,
  hasHint: true,
  blankCount: 0,
  unit: null,
  topic: { id: 't', title: 'Mirror images' },
};

describe('QuestionView with picture options', () => {
  it('shows the stem figure with its alt text and every option picture', () => {
    render(<QuestionView question={q} response={null} onChange={() => undefined} />);
    expect(screen.getByAltText(/dashed mirror line/)).toHaveAttribute('src', img('stem'));
    for (const k of ['A', 'B', 'C', 'D'])
      expect(screen.getByAltText(`Picture for option ${k}`)).toHaveAttribute('src', img(k));
    expect(screen.getByRole('radiogroup', { name: 'Answer options' })).toHaveClass('grid-cols-2');
  });

  it('lets the student pick a picture option by its letter', async () => {
    const onChange = vi.fn();
    render(<QuestionView question={q} response={null} onChange={onChange} />);
    await userEvent.click(screen.getByRole('radio', { name: 'Option C' }));
    expect(onChange).toHaveBeenCalledWith({ type: 'SINGLE_CHOICE', optionKey: 'C' });
  });

  it('describes a picture answer without an empty label', () => {
    expect(formatCorrectAnswer({ type: 'SINGLE_CHOICE', correct: 'B' }, q.options)).toBe(
      'B (picture)',
    );
  });
});
