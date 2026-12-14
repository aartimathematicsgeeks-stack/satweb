import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SaveExamAnswersInput, SubmitExamAttemptInput } from '@/shared/validation';
import { ATTEMPT_ID, attemptState } from './fixtures';

const nav = vi.hoisted(() => ({ replace: vi.fn(), push: vi.fn() }));
vi.mock('next/navigation', () => ({
  useParams: () => ({ attemptId: ATTEMPT_ID }),
  useRouter: () => nav,
  usePathname: () => `/student/exam/${ATTEMPT_ID}`,
}));

const api = vi.hoisted(() => ({
  attempt: vi.fn(),
  saveAnswers: vi.fn(),
  submit: vi.fn(),
  pause: vi.fn(),
  resume: vi.fn(),
}));
vi.mock('@/lib/api', async () => {
  const { ApiError } = await import('@/shared/api-client');
  return { ApiError, studentApi: { exams: api } };
});

import { ExamPlayerScreen } from '../player';

function renderPlayer() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <ExamPlayerScreen />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  // jsdom has no modal <dialog> support.
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
  };
  window.localStorage.clear();
  vi.clearAllMocks();
  api.attempt.mockResolvedValue(attemptState());
  api.saveAnswers.mockImplementation((_id: string, body: SaveExamAnswersInput) =>
    Promise.resolve({
      saved: body.answers.map((a) => ({
        attemptQuestionId: a.attemptQuestionId,
        clientSeq: a.clientSeq,
        applied: true,
      })),
      serverNow: '',
      remainingMs: 29 * 60_000,
      status: 'IN_PROGRESS',
    }),
  );
  api.submit.mockResolvedValue({ attemptId: ATTEMPT_ID, status: 'SUBMITTED', submittedAt: '' });
});

describe('exam player', () => {
  it('autosaves answers with clientSeq, never reveals correctness, and submits with a persisted key', async () => {
    const user = userEvent.setup();
    renderPlayer();
    expect(await screen.findByText('Stem of question 1')).toBeInTheDocument();
    expect(screen.getByRole('timer')).toHaveAccessibleName(/30 minutes left/);

    await user.click(screen.getByRole('radio', { name: /Option B: Beta 1/ }));
    await waitFor(() => expect(api.saveAnswers).toHaveBeenCalledTimes(1), { timeout: 3000 });
    const body = api.saveAnswers.mock.calls[0]![1] as SaveExamAnswersInput;
    expect(body.answers).toEqual([
      {
        attemptQuestionId: 'aq-1',
        response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
        markedForReview: false,
        clientSeq: 1,
      },
    ]);
    expect(await screen.findByText('All changes saved')).toBeInTheDocument();
    // No correctness or explanation during the exam.
    expect(screen.queryByText(/Correct/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Not quite/)).not.toBeInTheDocument();

    // Keyboard: → moves on, "1" picks option A, M marks for review.
    await user.keyboard('{ArrowRight}');
    expect(screen.getByText('Stem of question 2')).toBeInTheDocument();
    await user.keyboard('1');
    await user.keyboard('m');
    expect(screen.getByRole('radio', { name: /Option A: Alpha 2/ })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getAllByText('Marked for review').length).toBeGreaterThan(0);

    await user.click(screen.getAllByRole('button', { name: 'Submit' })[0]!);
    const dialog = await screen.findByRole('dialog', { name: 'Submit your test?' });
    expect(within(dialog).getByText('Answered').nextSibling).toHaveTextContent('2');
    expect(within(dialog).getByText('Not answered').nextSibling).toHaveTextContent('1');
    expect(within(dialog).getByText('Marked').nextSibling).toHaveTextContent('1');
    await user.click(within(dialog).getByRole('button', { name: 'Submit test' }));

    await waitFor(() => expect(api.submit).toHaveBeenCalledTimes(1));
    // Pending answers were flushed before submitting.
    const lastSave = api.saveAnswers.mock.calls.at(-1)![1] as SaveExamAnswersInput;
    expect(lastSave.answers).toContainEqual({
      attemptQuestionId: 'aq-2',
      response: { type: 'SINGLE_CHOICE', optionKey: 'A' },
      markedForReview: true,
      clientSeq: 2,
    });
    expect((api.submit.mock.calls[0]![1] as SubmitExamAttemptInput).idempotencyKey).toMatch(
      /^[0-9a-f-]{36}$/,
    );
    await waitFor(() => expect(nav.replace).toHaveBeenCalledWith(`/student/results/${ATTEMPT_ID}`));
    expect(window.localStorage.getItem(`oa.exam.autosave.v1.${ATTEMPT_ID}`)).toBeNull();
  });

  it('restores unsent local answers after a reload and re-sends them', async () => {
    window.localStorage.setItem(
      `oa.exam.autosave.v1.${ATTEMPT_ID}`,
      JSON.stringify({
        v: 1,
        attemptId: ATTEMPT_ID,
        answers: {
          'aq-3': {
            response: { type: 'SINGLE_CHOICE', optionKey: 'B' },
            markedForReview: false,
            clientSeq: 1,
          },
        },
        acked: {},
        inflight: null,
        savedAt: 0,
      }),
    );
    renderPlayer();
    await waitFor(() => expect(api.saveAnswers).toHaveBeenCalledTimes(1));
    expect((api.saveAnswers.mock.calls[0]![1] as SaveExamAnswersInput).answers[0]).toMatchObject({
      attemptQuestionId: 'aq-3',
      clientSeq: 1,
    });
  });

  it('goes straight to results when the attempt is already finished', async () => {
    api.attempt.mockResolvedValue(attemptState({ status: 'AUTO_SUBMITTED', remainingMs: 0 }));
    renderPlayer();
    await waitFor(() => expect(nav.replace).toHaveBeenCalledWith(`/student/results/${ATTEMPT_ID}`));
  });
});
