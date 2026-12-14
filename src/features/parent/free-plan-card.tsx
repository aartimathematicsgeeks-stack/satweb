'use client';

import { Sparkles } from 'lucide-react';
import { ButtonLink, Card } from '@/components/ui';
import { useBillingOverview } from '@/features/billing/hooks';
import { FeatureKey } from '@/shared/constants';

/**
 * Parent home: what the free plan includes and a route to Premium. Shown only to parents with no
 * subscription and no unlimited-practice grant (admin or payment-link grants count as paid).
 * Children never see this; it lives in the parent area only.
 */
export function FreePlanCard() {
  const overview = useBillingOverview();
  const o = overview.data;
  if (!o || o.subscription) return null;
  if (o.entitlements.some((e) => e.featureKey === FeatureKey.UNLIMITED_PRACTICE)) return null;
  const f = o.freeTier;
  const limits = [
    `${f.practiceQuestionsPerDay} practice questions a day`,
    `${f.worksheetsPerDay} printable ${f.worksheetsPerDay === 1 ? 'worksheet' : 'worksheets'} a day`,
    `${f.mockExamsPerMonth} mock ${f.mockExamsPerMonth === 1 ? 'test' : 'tests'} a month`,
  ];
  return (
    <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-bold text-muted">Your plan: Free</p>
        <p className="font-bold">{limits.join(' · ')}</p>
        <p className="text-sm text-ink-secondary">
          Premium removes these limits and adds the full mock-test library, the AI tutor and
          chapter-level reports. The free plan stays free for as long as you like.
        </p>
      </div>
      <ButtonLink href="/parent/billing" icon={Sparkles} className="shrink-0">
        See Premium plans
      </ButtonLink>
    </Card>
  );
}
