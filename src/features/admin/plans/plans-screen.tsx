'use client';

import { Coins, CreditCard, Pencil, Power, PowerOff, Star } from 'lucide-react';
import { useState } from 'react';
import { FEATURE_KEYS, type FeatureKey } from '@/shared/constants';
import type { PlanDto } from '@/shared/types';
import { planUpdateSchema } from '@/shared/validation';
import {
  Badge,
  Banner,
  Button,
  ButtonLink,
  ConfirmDialog,
  Dialog,
  EmptyState,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
  TextArea,
  TextField,
} from '@/components/ui';
import { formatMoney } from '@/features/billing/format';
import { errorMessage } from '@/lib/api';
import { CheckList, FlashBanner } from '../components/admin-ui';
import { useFlash, useResetOnHide } from '../hooks/use-editor-guards';
import { usePlans, useUpdatePlan } from '../hooks/use-ops';

const FEATURE_LABEL: Record<FeatureKey, string> = {
  'practice.unlimited': 'Unlimited practice',
  'exams.mock': 'Mock exams',
  'ai.tutor': 'AI tutor',
  'analytics.detailed': 'Detailed analytics',
  'profiles.multi_child': 'Multiple student profiles',
};

export function PlansScreen() {
  const plans = usePlans();
  const [editing, setEditing] = useState<PlanDto | null>(null);
  const [toggle, setToggle] = useState<{ plan: PlanDto; active: boolean } | null>(null);
  const [toggleError, setToggleError] = useState<string | null>(null);
  const update = useUpdatePlan();
  const { flash, success, clear } = useFlash();
  useResetOnHide(() => {
    setEditing(null);
    setToggle(null);
  });

  const runToggle = async () => {
    if (!toggle) return;
    setToggleError(null);
    try {
      await update.mutateAsync({ id: toggle.plan.id, body: { isActive: toggle.active } });
      success(`${toggle.plan.name} ${toggle.active ? 'activated' : 'deactivated'}.`);
      setToggle(null);
    } catch (e) {
      setToggleError(errorMessage(e));
    }
  };

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Commercial"
        title="Plans"
        subtitle="Subscription plans for parents."
        actions={
          <ButtonLink href="/admin/pricing" variant="secondary" icon={Coins}>
            Edit prices
          </ButtonLink>
        }
      />
      <FlashBanner flash={flash} onDismiss={clear} />
      {plans.error && !plans.data ? (
        <ErrorState error={plans.error} onRetry={() => void plans.refetch()} />
      ) : plans.isLoading ? (
        <LoadingState />
      ) : !plans.data?.length ? (
        <EmptyState icon={CreditCard} title="No plans configured" />
      ) : (
        <PlanGrid
          title="Parent plans"
          plans={plans.data}
          onEdit={setEditing}
          onToggle={(plan, active) => setToggle({ plan, active })}
        />
      )}
      <p className="text-xs text-muted">
        Inactive plans are hidden from new checkouts; existing subscribers keep their plan.
      </p>

      {editing ? (
        <EditPlanDialog
          key={editing.id}
          plan={editing}
          onClose={() => setEditing(null)}
          onSaved={success}
        />
      ) : null}
      {toggle ? (
        <ConfirmDialog
          open
          title={`${toggle.active ? 'Activate' : 'Deactivate'} ${toggle.plan.name}?`}
          message={
            toggle.active
              ? 'Parents will be able to choose this plan at checkout.'
              : 'Parents will no longer be able to choose this plan. Existing subscriptions are not canceled.'
          }
          confirmLabel={toggle.active ? 'Activate plan' : 'Deactivate plan'}
          tone={toggle.active ? 'primary' : 'danger'}
          loading={update.isPending}
          onConfirm={() => void runToggle()}
          onCancel={() => {
            setToggle(null);
            setToggleError(null);
          }}
        >
          {toggleError ? <Banner tone="danger">{toggleError}</Banner> : null}
        </ConfirmDialog>
      ) : null}
    </Page>
  );
}

function PlanGrid({
  title,
  subtitle,
  plans,
  onEdit,
  onToggle,
}: {
  title: string;
  subtitle?: string;
  plans: PlanDto[];
  onEdit: (p: PlanDto) => void;
  onToggle: (p: PlanDto, active: boolean) => void;
}) {
  if (!plans.length) return null;
  return (
    <section className="flex flex-col gap-3">
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
        {subtitle ? <p className="text-sm text-muted">{subtitle}</p> : null}
      </div>
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {plans.map((p) => (
          <li
            key={p.id}
            className="flex flex-col gap-3 rounded-card border border-border bg-surface p-5 shadow-card"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold">{p.name}</h2>
                <code className="text-xs text-muted">{p.code}</code>
              </div>
              <div className="flex flex-wrap justify-end gap-1">
                {p.isFree ? <Badge tone="success">Free</Badge> : null}
                {p.highlighted ? (
                  <Badge tone="warning" icon={Star}>
                    Highlighted
                  </Badge>
                ) : null}
              </div>
            </div>
            <p className="text-sm text-ink-secondary">
              {p.description || <span className="text-muted">No description</span>}
            </p>
            <dl className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-xs font-bold text-muted uppercase">Default price</dt>
                <dd>
                  {p.prices.length ? (
                    <ul>
                      {p.prices
                        .filter((pr) => !pr.countryId)
                        .map((pr) => (
                          <li key={pr.id}>
                            {formatMoney(pr.amountMinor, pr.currency)} /{' '}
                            {pr.interval === 'MONTH' ? 'month' : 'year'}
                          </li>
                        ))}
                    </ul>
                  ) : (
                    'No prices'
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-muted uppercase">Max students</dt>
                <dd>{p.maxStudents}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-1">
              {p.featureKeys.length ? (
                p.featureKeys.map((k) => (
                  <Badge key={k} tone="primary">
                    {FEATURE_LABEL[k] ?? k}
                  </Badge>
                ))
              ) : (
                <span className="text-xs text-muted">No paid features</span>
              )}
            </div>
            <div className="mt-auto flex flex-wrap gap-2 border-t border-border pt-3">
              <Button size="sm" variant="secondary" icon={Pencil} onClick={() => onEdit(p)}>
                Edit
              </Button>
              {p.isActive ? (
                <Button
                  size="sm"
                  variant="ghost"
                  icon={PowerOff}
                  className="text-danger-ink hover:bg-danger-soft"
                  onClick={() => onToggle(p, false)}
                >
                  Deactivate
                </Button>
              ) : (
                <Button size="sm" variant="ghost" icon={Power} onClick={() => onToggle(p, true)}>
                  Activate
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EditPlanDialog({
  plan,
  onClose,
  onSaved,
}: {
  plan: PlanDto;
  onClose: () => void;
  onSaved: (m: string) => void;
}) {
  const [name, setName] = useState(plan.name);
  const [description, setDescription] = useState(plan.description);
  const [features, setFeatures] = useState<string[]>([...plan.featureKeys]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const update = useUpdatePlan();
  const save = async () => {
    setError(null);
    const parsed = planUpdateSchema.safeParse({ name, description, featureKeys: features });
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const i of parsed.error.issues) e[String(i.path[0])] ??= i.message;
      setErrors(e);
      return;
    }
    setErrors({});
    try {
      await update.mutateAsync({ id: plan.id, body: parsed.data });
      onSaved(`${parsed.data.name ?? plan.name} saved.`);
      onClose();
    } catch (e) {
      setError(errorMessage(e));
    }
  };
  return (
    <Dialog
      open
      onClose={onClose}
      title={`Edit ${plan.name}`}
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button loading={update.isPending} onClick={() => void save()}>
            Save plan
          </Button>
        </>
      }
    >
      <TextField
        label="Name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
      />
      <TextArea
        label="Description"
        rows={3}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
      />
      <CheckList
        label="Included features"
        options={FEATURE_KEYS.map((k) => ({ value: k, label: FEATURE_LABEL[k] }))}
        value={features}
        onChange={setFeatures}
        error={errors.featureKeys}
        hint="Entitlements granted to subscribers of this plan."
      />
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </Dialog>
  );
}
