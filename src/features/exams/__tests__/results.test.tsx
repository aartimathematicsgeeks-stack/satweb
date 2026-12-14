import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ExamResults, filterQuestions } from '../results';
import { result } from './fixtures';

describe('exam results', () => {
  it('shows the server score, counts, breakdowns, personal best and recommendations', () => {
    render(<ExamResults result={result()} />);
    expect(screen.getByRole('progressbar', { name: 'Score 58.3%' })).toBeInTheDocument();
    expect(screen.getAllByText('1.75 / 3').length).toBeGreaterThan(0);
    expect(screen.getByText('New personal best!')).toBeInTheDocument();
    expect(screen.getByText('By section')).toBeInTheDocument();
    expect(screen.getByText('By topic')).toBeInTheDocument();
    expect(
      screen.getByText('You got 1 of 3 fraction questions right in this test.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Practice Linear equations/ })).toHaveAttribute(
      'href',
      '/student/practice?topicId=topic-1',
    );
    // Negative marks are shown as awarded by the server.
    expect(screen.getByText(/-0\.25 marks/)).toBeInTheDocument();
  });

  it('filters the question review by incorrect and skipped', async () => {
    const r = result();
    expect(filterQuestions(r.questions, 'incorrect').map((q) => q.attemptQuestionId)).toEqual([
      'aq-2',
    ]);
    expect(filterQuestions(r.questions, 'unanswered').map((q) => q.attemptQuestionId)).toEqual([
      'aq-3',
    ]);

    render(<ExamResults result={r} />);
    const review = screen.getByRole('region', { name: 'Review your answers' });
    expect(within(review).getAllByRole('listitem')).toHaveLength(3);
    await userEvent.click(screen.getByRole('tab', { name: 'Incorrect (1)' }));
    expect(within(review).getAllByRole('listitem')).toHaveLength(1);
    expect(within(review).getByText('Stem of question 2')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: 'Skipped (1)' }));
    expect(within(review).getByText('Stem of question 3')).toBeInTheDocument();
    expect(within(review).getByText('Skipped', { selector: 'span' })).toBeInTheDocument();
  });
});
