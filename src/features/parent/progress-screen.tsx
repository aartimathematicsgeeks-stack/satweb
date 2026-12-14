'use client';

import { Plus, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import {
  ButtonLink,
  EmptyState,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
  StudentAvatar,
} from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { cn } from '@/lib/cn';
import { gradeLabel } from './format';
import { useChildren } from './hooks';
import { ChildHeader, ChildProgressView } from './progress/child-progress';

/** /parent/progress — child switcher + the same progress dashboard. */
export function ProgressScreen() {
  const children = useChildren();
  const [selected, setSelected] = useState<string | null>(null);
  const list = children.data ?? [];
  const current = list.find((c) => c.id === selected) ?? list[0];

  return (
    <Page>
      <PageHeader
        eyebrow="Progress"
        title="How your students are doing"
        subtitle="Activity, strengths and topics to practice, based only on what they’ve actually done."
      />
      {children.isError ? (
        <ErrorState
          error={new Error(errorMessage(children.error))}
          onRetry={() => void children.refetch()}
        />
      ) : children.isPending ? (
        <LoadingState />
      ) : !current ? (
        <EmptyState
          icon={TrendingUp}
          title="No progress to show yet"
          message="Add your student’s profile. Their progress appears here as soon as they start studying."
          action={
            <ButtonLink href="/parent/children/new" icon={Plus}>
              Add your student
            </ButtonLink>
          }
        />
      ) : (
        <>
          {list.length > 1 ? (
            <div
              role="tablist"
              aria-label="Choose a student"
              className="flex gap-2 overflow-x-auto pb-1"
            >
              {list.map((c) => {
                const on = c.id === current.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setSelected(c.id)}
                    className={cn(
                      'flex min-h-12 shrink-0 cursor-pointer items-center gap-2 rounded-full border-[1.5px] py-1 pr-4 pl-1 font-bold transition-colors',
                      on
                        ? 'border-primary bg-primary-soft text-primary'
                        : 'border-border bg-surface text-ink-secondary hover:border-border-strong',
                    )}
                  >
                    <StudentAvatar avatar={c.avatar} size={36} />
                    {c.displayName}
                    <span className="text-xs font-semibold text-muted">{gradeLabel(c)}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
          <div role={list.length > 1 ? 'tabpanel' : undefined} className="flex flex-col gap-6">
            <ChildHeader student={current} />
            <ChildProgressView key={current.id} childId={current.id} showHeader={false} />
          </div>
        </>
      )}
    </Page>
  );
}
