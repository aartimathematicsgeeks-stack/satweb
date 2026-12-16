import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '@/shared/api-client';
import type { PracticeAnswerInput } from '@/shared/validation';
import { SESSION, feedback, session } from './fixtures';

const practice = vi.hoisted(() => ({
  get: vi.fn(),
  answer: vi.fn(),
  hint: vi.fn(),
  complete: vi.fn(),
  create: vi.fn(),
}));
const ai = vi.hoisted(() => ({ tutor: vi.fn() }));

vi.mock('@/lib/api', async () => {
  const { ApiError: E } = await import('@/shared/api-client');
  return { studentApi: { practice, ai }, ApiError: E };
});
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
  usePathname: () => '/student/practice/x',
}));

import { PracticePlayer } from '../player';

function wrap(children: ReactNode) {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}

beforeEach(() => {
  vi.clearAllMocks();
  practice.get.mockResolvedValue(session());
});

describe('PracticePlayer', () => {
  it('shows feedback only after the answer is checked by the server', async () => {
    practice.answer.mockResolvedValue(feedback());
    const user = userEvent.setup();
    render(wrap(<PracticePlayer sessionId={SESSION} />));
    expect(await screen.findByText('Which is the largest?')).toBeInTheDocument();
    expect(screen.queryByText('Nine is bigger than two.')).not.toBeInTheDocument();
    expect(screen.queryByText(/Not quite/)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Check' })).toBeDisabled();

    await user.click(screen.getByRole('radio', { name: /Option A/ }));
    expect(screen.queryByText('Nine is bigger than two.')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Check' }));

    expect(await screen.findByText('Nine is bigger than two.')).toBeInTheDocument();
    expect(screen.getByText(/Not quite/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Ask the tutor why/ })).toBeInTheDocument();
    const body = practice.answer.mock.calls[0]![1] as PracticeAnswerInput;
    expect(body.response).toEqual({ type: 'SINGLE_CHOICE', optionKey: 'A' });
  });

  it('opens the tutor about this question on the practice page', async () => {
    // jsdom has no modal dialogs.
    HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
      this.setAttribute('open', '');
    };
    HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
      this.removeAttribute('open');
    };
    practice.answer.mockResolvedValue(feedback());
    ai.tutor.mockResolvedValue({
      reply: 'Nine is larger than two.',
      remainingToday: 39,
      providerMode: 'live',
    });
    const user = userEvent.setup();
    render(wrap(<PracticePlayer sessionId={SESSION} />));
    await user.click(await screen.findByRole('radio', { name: /Option A/ }));
    await user.click(screen.getByRole('button', { name: 'Check' }));
    await user.click(await screen.findByRole('button', { name: /Ask the tutor why/ }));

    const panel = await screen.findByRole('dialog', { name: 'Ask the tutor' });
    expect(panel).toHaveTextContent('About this question only · Question 1 of');
    await user.click(screen.getByRole('button', { name: 'Why is my answer wrong?' }));

    expect(await screen.findByText('Nine is larger than two.')).toBeInTheDocument();
    const sent = ai.tutor.mock.calls[0]![0];
    expect(sent).toMatchObject({
      message: 'Why is my answer wrong?',
      mode: 'why_wrong',
      questionId: session().questions[0]!.question.questionId,
      practiceSessionId: SESSION,
    });

    // Closing keeps the practice page; reopening keeps the conversation.
    await user.click(screen.getByRole('button', { name: 'Close the tutor' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Ask the tutor why/ }));
    expect(await screen.findByText('Nine is larger than two.')).toBeInTheDocument();
  });

  it('retries a failed check with the same idempotency key', async () => {
    practice.answer
      .mockRejectedValueOnce(new ApiError(0, 'NETWORK_ERROR', 'offline'))
      .mockResolvedValueOnce(feedback({ isCorrect: true, scoreFraction: 1 }));
    const user = userEvent.setup();
    render(wrap(<PracticePlayer sessionId={SESSION} />));
    await user.click(await screen.findByRole('radio', { name: /Option B/ }));
    await user.click(screen.getByRole('button', { name: 'Check' }));
    const retry = await screen.findByRole('button', { name: 'Try again' });
    expect(screen.queryByText('Nine is bigger than two.')).not.toBeInTheDocument();
    await user.click(retry);
    await waitFor(() => expect(practice.answer).toHaveBeenCalledTimes(2));
    const [first, second] = practice.answer.mock.calls.map(
      (c) => (c[1] as PracticeAnswerInput).idempotencyKey,
    );
    expect(first).toBeTruthy();
    expect(second).toBe(first);
    expect(await screen.findByText(/Correct/)).toBeInTheDocument();
  });
});
