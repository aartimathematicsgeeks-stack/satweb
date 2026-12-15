'use client';

import { BookOpen, Gift, Plus, ShieldCheck, Sparkles, UserPlus } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Banner, ButtonLink, Card, ErrorState, Page, PageHeader, Skeleton } from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { brand } from '@/lib/config';
import { paymentsEnabled } from '@/shared/constants';
import { useSession } from '@/store/session';
import { GiftDashboardCard, GiftWaitingCard } from '@/features/gifts/gift-spotlight';
import { AssessmentNote } from './assessment-note';
import { ChildCard } from './child-card';
import { FreePlanCard } from './free-plan-card';
import { ParentAssignmentsSpotlight } from '@/features/assignments/parent-screens';
import { useChildren, useChildrenProgress, useOpenLearningProfile } from './hooks';

/** Set by the student app when a child's session token expires (`/parent?notice=…`). */
export const STUDENT_SESSION_ENDED = 'student-session-ended';

/** /parent — children overview, welcome and empty states. */
export function ParentHome() {
  const router = useRouter();
  const params = useSearchParams();
  const welcome = params.get('welcome') === '1';
  const sessionEnded = params.get('notice') === STUDENT_SESSION_ENDED;
  const endedStudentId = params.get('student');
  const firstName = useSession((s) => s.me?.user.name?.split(' ')[0] ?? null);
  const children = useChildren();
  const progress = useChildrenProgress((children.data ?? []).map((c) => c.id));
  const open = useOpenLearningProfile();
  const hasChildren = (children.data?.length ?? 0) > 0;
  const endedName = endedStudentId
    ? children.data?.find((c) => c.id === endedStudentId)?.displayName
    : undefined;

  return (
    <Page>
      <PageHeader
        eyebrow="Parent dashboard"
        title={firstName ? `Hello, ${firstName}` : 'Your students'}
        subtitle={
          hasChildren
            ? 'Open your student’s profile to study, or check how they’re doing.'
            : undefined
        }
        actions={
          <>
            {paymentsEnabled() ? (
              <ButtonLink href="/gift" icon={Gift} variant="secondary">
                Send a gift
              </ButtonLink>
            ) : null}
            {hasChildren ? (
              <ButtonLink href="/parent/children/new" icon={Plus} variant="secondary">
                Add a student
              </ButtonLink>
            ) : null}
          </>
        }
      />

      {welcome ? (
        <Banner
          tone="success"
          title={`Welcome to ${brand.productName}!`}
          onDismiss={() => router.replace('/parent')}
        >
          Your account is ready.{' '}
          {hasChildren
            ? 'Your students are below.'
            : 'Next, add your student’s profile. It takes about a minute.'}
        </Banner>
      ) : null}

      {paymentsEnabled() ? <GiftWaitingCard /> : null}

      {children.isPending || children.isError ? null : <AssessmentNote hasChildren={hasChildren} />}

      {sessionEnded ? (
        <Banner tone="info" title="Study session ended" onDismiss={() => router.replace('/parent')}>
          {endedName ? `${endedName}’s study session ended` : 'Your student’s study session ended'}.
          Open their profile again to continue.
        </Banner>
      ) : null}

      {hasChildren ? <ParentAssignmentsSpotlight students={children.data ?? []} /> : null}

      {children.isError ? (
        <ErrorState
          error={new Error(errorMessage(children.error))}
          onRetry={() => void children.refetch()}
        />
      ) : children.isPending ? (
        <div className="grid gap-6 md:grid-cols-2" role="status" aria-label="Loading students">
          <Skeleton className="h-72 rounded-card" />
          <Skeleton className="h-72 rounded-card" />
        </div>
      ) : hasChildren ? (
        <ul className="grid gap-6 md:grid-cols-2">
          {children.data.map((child, i) => (
            <li key={child.id}>
              <ChildCard
                child={child}
                progress={progress[i] ?? { data: undefined, isError: false, isPending: true }}
                opening={open.isPending && open.variables === child.id}
                openError={open.isError && open.variables === child.id ? open.error : undefined}
                onOpen={() => open.mutate(child.id)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <GetStarted />
      )}

      {hasChildren && paymentsEnabled() ? <FreePlanCard /> : null}

      {paymentsEnabled() ? <GiftDashboardCard /> : null}
    </Page>
  );
}

function GetStarted() {
  const steps = [
    {
      icon: UserPlus,
      title: 'Add your student',
      text: 'A nickname, an avatar and, if you like, a target score and test date. Nothing more.',
    },
    {
      icon: BookOpen,
      title: 'Open their study profile',
      text: 'Hand over the device. Leaving the profile needs your password.',
    },
    {
      icon: Sparkles,
      title: 'Follow their progress',
      text: 'Activity, strengths and topics to practice appear here as they learn.',
    },
  ];
  return (
    <Card className="flex flex-col items-center gap-8 px-6 py-12 text-center">
      <div className="flex flex-col items-center gap-3">
        <h2 className="text-2xl font-extrabold">Set up your first student profile</h2>
        <p className="max-w-lg text-ink-secondary">
          Each student gets their own profile with skill lessons, practice and full-length Digital
          SAT practice tests.
        </p>
      </div>
      <ol className="grid w-full max-w-3xl gap-4 text-left sm:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col gap-2 rounded-xl bg-surface-muted p-4">
            <span className="flex items-center gap-2 text-sm font-bold text-primary">
              <s.icon className="size-4" aria-hidden /> Step {i + 1}
            </span>
            <span className="font-bold">{s.title}</span>
            <span className="text-sm text-ink-secondary">{s.text}</span>
          </li>
        ))}
      </ol>
      <div className="flex flex-col items-center gap-2">
        <ButtonLink href="/parent/children/new" size="lg" icon={Plus}>
          Add your student
        </ButtonLink>
      </div>
      <p className="flex items-center gap-1.5 text-sm text-muted">
        <ShieldCheck className="size-4" aria-hidden /> We collect only what’s needed to personalize
        practice.
      </p>
    </Card>
  );
}
