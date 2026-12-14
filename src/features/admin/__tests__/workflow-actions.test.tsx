import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import type { ContentStatus } from '@/shared/constants';
import { WorkflowActions } from '../components/workflow-actions';
import { reviewTransitions } from '../lib/workflow';

vi.mock('@/lib/api', () => ({
  errorMessage: (e: unknown) => (e instanceof Error ? e.message : 'error'),
}));

beforeAll(() => {
  // jsdom lacks the native <dialog> modal API.
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
    this.removeAttribute('open');
  };
});

function setup(status: ContentStatus, allowed: ContentStatus[]) {
  const onTransition = vi
    .fn<(to: ContentStatus, comment?: string) => Promise<unknown>>()
    .mockResolvedValue(undefined);
  render(
    <WorkflowActions
      status={status}
      allowedTransitions={allowed}
      onTransition={onTransition}
      entityLabel="question"
    />,
  );
  return { onTransition, user: userEvent.setup() };
}

describe('WorkflowActions', () => {
  it('renders exactly the allowed transitions', () => {
    setup('PENDING_REVIEW', ['APPROVED', 'REJECTED']);
    const buttons = screen.getAllByRole('button');
    expect(buttons.map((b) => b.textContent)).toEqual(['Approve', 'Reject…']);
    expect(screen.queryByRole('button', { name: /publish/i })).toBeNull();
    expect(screen.queryByRole('button', { name: /archive/i })).toBeNull();
  });

  it('renders nothing when no transitions are allowed', () => {
    const { container } = render(
      <WorkflowActions status="PUBLISHED" allowedTransitions={[]} onTransition={vi.fn()} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('labels DRAFT by origin and runs simple transitions immediately', async () => {
    const { onTransition, user } = setup('PENDING_REVIEW', ['DRAFT']);
    await user.click(screen.getByRole('button', { name: 'Withdraw to draft' }));
    expect(onTransition).toHaveBeenCalledWith('DRAFT', undefined);
  });

  it('requires a comment before rejecting', async () => {
    const { onTransition, user } = setup('PENDING_REVIEW', ['APPROVED', 'REJECTED']);
    await user.click(screen.getByRole('button', { name: 'Reject…' }));
    const dialog = await screen.findByRole('dialog');
    const confirm = screen
      .getAllByRole('button', { name: 'Reject' })
      .find((b) => dialog.contains(b));
    expect(confirm).toBeDefined();
    expect(confirm).toBeDisabled();
    await user.click(confirm as HTMLElement);
    expect(onTransition).not.toHaveBeenCalled();
    await user.type(screen.getByLabelText(/comment/i), '  Option C is also correct ');
    expect(confirm).toBeEnabled();
    await user.click(confirm as HTMLElement);
    await waitFor(() =>
      expect(onTransition).toHaveBeenCalledWith('REJECTED', 'Option C is also correct'),
    );
  });

  it('asks for confirmation before publishing', async () => {
    const { onTransition, user } = setup('APPROVED', ['PUBLISHED', 'DRAFT']);
    await user.click(screen.getByRole('button', { name: 'Publish' }));
    expect(onTransition).not.toHaveBeenCalled();
    expect(await screen.findByText(/visible to students immediately/)).toBeInTheDocument();
    const dialog = screen.getByRole('dialog');
    const confirm = screen
      .getAllByRole('button', { name: 'Publish' })
      .find((b) => dialog.contains(b));
    await user.click(confirm as HTMLElement);
    await waitFor(() => expect(onTransition).toHaveBeenCalledWith('PUBLISHED', undefined));
  });

  it('disables a transition with a visible reason', () => {
    render(
      <WorkflowActions
        status="APPROVED"
        allowedTransitions={['PUBLISHED']}
        onTransition={vi.fn()}
        disabledReasons={{ PUBLISHED: 'Preview is invalid' }}
      />,
    );
    expect(screen.getByRole('button', { name: 'Publish' })).toBeDisabled();
    expect(screen.getByText('Preview is invalid')).toBeInTheDocument();
  });
});

describe('reviewTransitions', () => {
  it('derives reviewer actions from permissions', () => {
    expect(reviewTransitions('PENDING_REVIEW', ['content.review'])).toEqual([
      'APPROVED',
      'REJECTED',
    ]);
    expect(reviewTransitions('APPROVED', ['content.review'])).toEqual([]);
    expect(reviewTransitions('APPROVED', ['content.publish'])).toEqual(['PUBLISHED']);
    expect(reviewTransitions('PENDING_REVIEW', ['content.write'])).toEqual([]);
  });
});
