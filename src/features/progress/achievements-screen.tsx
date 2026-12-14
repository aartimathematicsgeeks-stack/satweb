'use client';

import { Award } from 'lucide-react';
import type { AchievementDto } from '@/shared/types';
import { Badge, EmptyState, Page, PageHeader, ProgressBar, SectionHeader } from '@/components/ui';
import { QueryView } from '@/features/student/components';
import { shortDate } from '@/features/student/format';
import { cn } from '@/lib/cn';
import { AchievementIcon, type BadgeTier, badgeTiers, tierLabel } from './achievement-icon';
import { useAchievements } from './hooks';

export function AchievementsScreen() {
  const query = useAchievements();
  return (
    <Page>
      <PageHeader
        eyebrow="Badges"
        title="My badges"
        subtitle="Earn badges by learning, practicing and keeping your streak."
      />
      <QueryView query={query} loadingLabel="Loading badges…">
        {(list) => <AchievementsView list={list} />}
      </QueryView>
    </Page>
  );
}

function AchievementCard({ a, tier }: { a: AchievementDto; tier: BadgeTier }) {
  const earned = !!a.earnedAt;
  return (
    <li
      className={cn(
        'flex flex-col gap-3 rounded-card border p-5',
        earned ? 'border-transparent bg-grape-soft' : 'border-border bg-surface',
      )}
    >
      <div className="flex items-start gap-3">
        <AchievementIcon icon={a.icon} tier={tier} earned={earned} />
        <div className="min-w-0 flex-1">
          <p className={cn('font-extrabold', !earned && 'text-ink-secondary')}>{a.name}</p>
          <p className="text-xs font-bold tracking-wide text-muted uppercase">{tierLabel(tier)}</p>
          <p className="text-sm text-muted">{a.description}</p>
        </div>
      </div>
      {earned ? (
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-muted">
          <Badge tone="success">Earned {a.earnedAt ? shortDate(a.earnedAt) : ''}</Badge>
          {a.xpReward ? <Badge tone="warning">+{a.xpReward} XP</Badge> : null}
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          <ProgressBar value={a.progress} label={`${a.name} progress`} size="sm" color="bg-grape" />
          <p className="flex justify-between text-xs font-bold text-muted">
            <span>{Math.round(Math.max(0, Math.min(1, a.progress)) * 100)}% there</span>
            {a.xpReward ? <span>+{a.xpReward} XP</span> : null}
          </p>
        </div>
      )}
    </li>
  );
}

export function AchievementsView({ list }: { list: AchievementDto[] }) {
  if (!list.length)
    return (
      <EmptyState
        icon={Award}
        title="Badges are coming"
        message="There are no badges to earn yet. Keep learning and they’ll appear here."
      />
    );
  const earned = list
    .filter((a) => a.earnedAt)
    .sort((a, b) => (b.earnedAt ?? '').localeCompare(a.earnedAt ?? ''));
  const locked = list.filter((a) => !a.earnedAt).sort((a, b) => b.progress - a.progress);
  const tiers = badgeTiers(list);
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        <SectionHeader title={`Earned (${earned.length})`} />
        {earned.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {earned.map((a) => (
              <AchievementCard key={a.id} a={a} tier={tiers.get(a.id) ?? 'gold'} />
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">
            No badges yet. Finish a lesson or a practice to earn your first one!
          </p>
        )}
      </section>
      {locked.length ? (
        <section className="flex flex-col gap-3">
          <SectionHeader title={`Still to earn (${locked.length})`} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {locked.map((a) => (
              <AchievementCard key={a.id} a={a} tier={tiers.get(a.id) ?? 'gold'} />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
