'use client';

import {
  ArrowRight,
  BookOpen,
  CircleCheckBig,
  CircleHelp,
  Globe,
  GraduationCap,
  Hourglass,
  Plus,
  School,
  Sparkles,
  Timer,
  Upload,
  UserRound,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Permission } from '@/shared/constants';
import {
  Badge,
  Card,
  CardLink,
  ErrorState,
  Page,
  PageHeader,
  SectionHeader,
  Skeleton,
  Stat,
} from '@/components/ui';
import { useSession } from '@/store/session';
import { useCan } from '../hooks/use-can';
import { useAdminStats, useReviewQueue } from '../hooks/use-content';
import { ENTITY_LABELS, entityHref, relativeTime } from '../lib/format';
import { StatusBadge } from '../components/status-badge';

const n = (v: number) => v.toLocaleString('en');

interface QuickLink {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
  perm: Permission;
}
const QUICK: QuickLink[] = [
  {
    href: '/admin/students',
    label: 'Students',
    description: 'Every child’s profile, progress and activity',
    icon: GraduationCap,
    perm: Permission.STUDENTS_VIEW_ALL,
  },
  {
    href: '/admin/questions/new',
    label: 'New question',
    description: 'Write a question with answer key and explanation',
    icon: CircleHelp,
    perm: Permission.CONTENT_WRITE,
  },
  {
    href: '/admin/lessons/new',
    label: 'New lesson',
    description: 'Build a lesson from sections and blocks',
    icon: BookOpen,
    perm: Permission.CONTENT_WRITE,
  },
  {
    href: '/admin/exam-templates/new',
    label: 'New mock test',
    description: 'Define sections and question rules',
    icon: Timer,
    perm: Permission.EXAMS_MANAGE,
  },
  {
    href: '/admin/imports',
    label: 'Bulk import',
    description: 'Upload questions from CSV or JSON',
    icon: Upload,
    perm: Permission.CONTENT_WRITE,
  },
  {
    href: '/admin/ai',
    label: 'AI generator',
    description: 'Draft questions for a topic',
    icon: Sparkles,
    perm: Permission.AI_GENERATE,
  },
  {
    href: '/admin/academics',
    label: 'Academics',
    description: 'Grades, subjects, chapters and topics',
    icon: School,
    perm: Permission.CONTENT_READ,
  },
];

export function DashboardScreen() {
  const can = useCan();
  const name = useSession((s) => s.me?.user.name);
  const stats = useAdminStats(can(Permission.ANALYTICS_VIEW));
  const canReview = can(Permission.CONTENT_REVIEW) || can(Permission.CONTENT_PUBLISH);
  const queue = useReviewQueue(can(Permission.CONTENT_READ));
  const pending = queue.data?.length ?? stats.data?.content.questionsPendingReview;
  const s = stats.data;

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Content studio"
        title={name ? `Welcome back, ${name.split(' ')[0]}` : 'Welcome back'}
        subtitle="Here’s what’s happening across the content library."
      />

      {can(Permission.CONTENT_READ) ? (
        <Link
          href="/admin/review"
          className="flex flex-wrap items-center gap-4 rounded-card border border-warning/40 bg-warning-soft p-5 transition hover:shadow-raised"
        >
          <span className="flex size-12 items-center justify-center rounded-2xl bg-surface text-warning-ink">
            <Hourglass className="size-6" aria-hidden />
          </span>
          <span className="flex flex-1 flex-col">
            <span className="text-2xl font-extrabold">
              {pending === undefined ? '…' : n(pending)}
            </span>
            <span className="text-sm font-semibold text-ink-secondary">
              {pending === 1 ? 'item is' : 'items are'} waiting in the review queue
              {canReview ? '' : ' (reviewers will pick them up)'}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 font-bold text-ink">
            Open queue <ArrowRight className="size-4" aria-hidden />
          </span>
        </Link>
      ) : null}

      {can(Permission.ANALYTICS_VIEW) ? (
        <section aria-labelledby="stats-h" className="flex flex-col gap-4">
          <h2 id="stats-h" className="sr-only">
            Statistics
          </h2>
          {stats.error && !s ? (
            <Card>
              <ErrorState
                error={stats.error}
                onRetry={() => void stats.refetch()}
                title="Couldn’t load statistics"
              />
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard title="Content" loading={!s}>
                {s ? (
                  <>
                    <Stat
                      icon={CircleHelp}
                      value={n(s.content.questionsPublished)}
                      label="Published questions"
                    />
                    <Stat
                      icon={Hourglass}
                      tone="warning"
                      value={n(s.content.questionsPendingReview)}
                      label="Questions pending review"
                    />
                  </>
                ) : null}
              </StatCard>
              <StatCard title="Lessons & tests" loading={!s}>
                {s ? (
                  <>
                    <Stat
                      icon={BookOpen}
                      tone="success"
                      value={n(s.content.lessonsPublished)}
                      label="Published lessons"
                    />
                    <Stat
                      icon={Timer}
                      tone="info"
                      value={n(s.content.examTemplatesPublished)}
                      label="Published mock tests"
                    />
                  </>
                ) : null}
              </StatCard>
              <StatCard title="Last 7 days" loading={!s}>
                {s ? (
                  <>
                    <Stat
                      icon={Zap}
                      value={n(s.activity.practiceAnswers7d)}
                      label="Practice answers"
                    />
                    <Stat
                      icon={GraduationCap}
                      tone="success"
                      value={n(s.activity.examsSubmitted7d)}
                      label={`Exams submitted · ${n(s.activity.activeStudents7d)} active students`}
                    />
                  </>
                ) : null}
              </StatCard>
              <StatCard title="People" loading={!s}>
                {s ? (
                  <>
                    <Stat
                      icon={Users}
                      tone="info"
                      value={`${n(s.users.parents)} / ${n(s.users.students)}`}
                      label="Parents / students"
                    />
                    <Stat
                      icon={UserRound}
                      tone="primary"
                      value={`${n(s.users.staff)} · ${n(s.subscriptions.active)}`}
                      label="Staff · active subscriptions"
                    />
                  </>
                ) : null}
              </StatCard>
            </div>
          )}
        </section>
      ) : null}

      <section aria-labelledby="quick-h" className="flex flex-col gap-4">
        <SectionHeader title={<span id="quick-h">Quick actions</span>} />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {QUICK.filter((q) => can(q.perm)).map((q) => (
            <CardLink key={q.href} href={q.href} className="flex items-start gap-3 p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <q.icon className="size-5" aria-hidden />
              </span>
              <span className="flex flex-col">
                <span className="flex items-center gap-1 font-bold">
                  {q.href.endsWith('/new') ? <Plus className="size-4" aria-hidden /> : null}
                  {q.label}
                </span>
                <span className="text-sm text-muted">{q.description}</span>
              </span>
            </CardLink>
          ))}
        </div>
      </section>

      {can(Permission.CONTENT_READ) && queue.data?.length ? (
        <section aria-labelledby="recent-h" className="flex flex-col gap-4">
          <SectionHeader
            title={<span id="recent-h">Recently submitted</span>}
            action={
              <Link href="/admin/review" className="text-sm font-bold text-primary hover:underline">
                See all
              </Link>
            }
          />
          <ul className="flex flex-col divide-y divide-border rounded-card border border-border bg-surface shadow-card">
            {[...queue.data]
              .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
              .slice(0, 5)
              .map((item) => (
                <li key={`${item.entityType}-${item.entityId}`}>
                  <Link
                    href={entityHref(item.entityType, item.entityId)}
                    className="flex flex-wrap items-center gap-3 p-4 hover:bg-primary-soft/40"
                  >
                    <Badge>{ENTITY_LABELS[item.entityType]}</Badge>
                    <span className="min-w-0 flex-1 truncate font-bold">{item.title}</span>
                    <StatusBadge status={item.status} />
                    <span className="text-xs text-muted">{relativeTime(item.submittedAt)}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ) : null}

      <p className="flex items-center gap-2 text-xs text-muted">
        <Globe className="size-3.5" aria-hidden /> Only published content is visible to students.{' '}
        <CircleCheckBig className="size-3.5" aria-hidden /> Every change goes through review.
      </p>
    </Page>
  );
}

function StatCard({
  title,
  loading,
  children,
}: {
  title: string;
  loading: boolean;
  children: ReactNode;
}) {
  return (
    <Card className="flex flex-col gap-4">
      <h3 className="text-xs font-bold tracking-widest text-muted uppercase">{title}</h3>
      {loading ? (
        <>
          <Skeleton className="h-10" />
          <Skeleton className="h-10" />
        </>
      ) : (
        children
      )}
    </Card>
  );
}
