import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useBillingOverview } from '@/features/billing/hooks';
import { FreePlanCard } from '../free-plan-card';

vi.mock('@/features/billing/hooks', () => ({ useBillingOverview: vi.fn() }));

const freeTier = {
  practiceQuestionsPerDay: 30,
  worksheetsPerDay: 1,
  mockExamsPerMonth: 1,
  maxStudents: 1,
};
const overview = (data: unknown) =>
  vi.mocked(useBillingOverview).mockReturnValue({ data } as ReturnType<typeof useBillingOverview>);

describe('FreePlanCard', () => {
  it('shows the free limits and a link to plans for a free parent', () => {
    overview({ subscription: null, entitlements: [], freeTier, payments: [] });
    render(<FreePlanCard />);
    expect(screen.getByText(/30 practice questions a day/)).toBeInTheDocument();
    expect(
      screen.getByText(/1 printable worksheet a day · 1 mock test a month/),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /see premium plans/i })).toHaveAttribute(
      'href',
      '/parent/billing',
    );
  });

  it('is hidden with a subscription, an unlimited grant, or while loading', () => {
    overview({ subscription: { id: 's' }, entitlements: [], freeTier, payments: [] });
    const { container, rerender } = render(<FreePlanCard />);
    expect(container).toBeEmptyDOMElement();
    overview({
      subscription: null,
      entitlements: [{ featureKey: 'practice.unlimited', validUntil: null }],
      freeTier,
      payments: [],
    });
    rerender(<FreePlanCard />);
    expect(container).toBeEmptyDOMElement();
    overview(undefined);
    rerender(<FreePlanCard />);
    expect(container).toBeEmptyDOMElement();
  });
});
