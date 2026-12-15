'use client';

import { ArrowLeft, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { PRACTICE_LEVEL_INFO } from '@/shared/constants';
import type { StaffStudentDetail } from '@/shared/types';
import {
  Badge,
  Banner,
  Card,
  ErrorState,
  LoadingState,
  Page,
  Segmented,
  StudentAvatar,
} from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { formatE164 } from '@/shared/phone';
import { gradeLabel } from '@/features/parent/format';
import { ChildProgressView } from '@/features/parent/progress/child-progress';
import { STAFF_SCOPE, StudentScopeProvider } from '@/features/parent/student-scope';
import { ExamReviewScreen } from '@/features/parent/exam-review';
import { formatDate } from '../lib/format';
import { ActivityCalendar } from './activity-calendar';
import { ActivityLog } from './activity-log';
import { todayIn } from './calendar';
import { useStaffStudent } from './hooks';
import { StaffStudentAssignments } from '@/features/assignments/admin-screens';

type Tab = 'progress' | 'calendar' | 'log' | 'assignments';
const TABS: { value: Tab; label: string }[] = [
  { value: 'progress', label: 'Progress' },
  { value: 'calendar', label: 'Calendar & daily progress' },
  { value: 'log', label: 'Activity log' },
  { value: 'assignments', label: 'Assignments & rank' },
];

function BackToStudents() {
  return (
    <Link
      href="/admin/students"
      className="inline-flex min-h-11 w-fit items-center gap-1.5 font-bold text-primary hover:underline"
    >
      <ArrowLeft className="size-4" aria-hidden /> Students
    </Link>
  );
}

/** /admin/students/[id]: one child's profile, progress, activity calendar and full log (read-only). */
export function StaffStudentScreen({ id }: { id: string }) {
  const detail = useStaffStudent(id);
  const [tab, setTab] = useState<Tab>('progress');

  if (detail.isError)
    return (
      <Page>
        <BackToStudents />
        <ErrorState
          error={new Error(errorMessage(detail.error))}
          onRetry={() => void detail.refetch()}
        />
      </Page>
    );
  if (!detail.data) return <LoadingState label="Loading student…" />;
  const d = detail.data;
  const today = todayIn(d.timezone);
  const startMonth = (d.lastActiveDate ?? today).slice(0, 7);

  return (
    <StudentScopeProvider scope={STAFF_SCOPE}>
      <Page width="wide">
        <BackToStudents />
        <ProfileCard detail={d} />
        <Segmented<Tab> label="Student view" value={tab} onChange={setTab} options={TABS} />
        {tab === 'progress' ? (
          <ChildProgressView childId={id} showHeader={false} />
        ) : tab === 'calendar' ? (
          <ActivityCalendar
            studentId={id}
            today={today}
            firstMonth={d.firstActiveDate?.slice(0, 7) ?? null}
            initialMonth={startMonth}
            timeZone={d.timezone}
          />
        ) : tab === 'assignments' ? (
          <StaffStudentAssignments studentId={id} />
        ) : (
          <ActivityLog studentId={id} timeZone={d.timezone} />
        )}
      </Page>
    </StudentScopeProvider>
  );
}

function ProfileCard({ detail: d }: { detail: StaffStudentDetail }) {
  const s = d.student;
  return (
    <>
      {d.deletedAt ? (
        <Banner tone="danger">
          A parent deleted this student on {formatDate(d.deletedAt)}. It is hidden from the family
          and{' '}
          {d.erasesAt
            ? `will be permanently erased on ${formatDate(d.erasesAt)}`
            : 'will be erased soon'}
          .
        </Banner>
      ) : null}
      <Card className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-center gap-4">
          <StudentAvatar avatar={s.avatar} size={64} />
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="flex flex-wrap items-center gap-2 text-2xl font-extrabold tracking-tight">
              {s.displayName}
              {d.deletedAt ? <Badge tone="danger">Deleted</Badge> : null}
            </h1>
            <p className="text-muted">
              {gradeLabel(s)} · {s.curriculum.name} · {s.country.name}
            </p>
            <dl className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-secondary">
              <Fact
                label="Target score"
                value={s.targetScore ? String(s.targetScore) : 'Not set'}
              />
              <Fact
                label="Test date"
                value={s.testDate ? formatDate(`${s.testDate}T12:00:00Z`) : 'Not set'}
              />
              <Fact label="Daily goal" value={`${s.dailyGoalMinutes} min`} />
              <Fact
                label="Practice level"
                value={PRACTICE_LEVEL_INFO[s.practiceLevel]?.label ?? s.practiceLevel}
              />
              <Fact label="Added" value={formatDate(s.createdAt)} />
              <Fact label="Time zone" value={d.timezone} />
            </dl>
          </div>
        </div>
        <div className="flex min-w-60 flex-col gap-2">
          <h2 className="text-sm font-bold text-muted">
            {d.parents.length === 1 ? 'Parent' : 'Parents'}
          </h2>
          {d.parents.length ? (
            <ul className="flex flex-col gap-3">
              {d.parents.map((p) => (
                <li key={p.userId} className="flex flex-col gap-0.5">
                  <span className="font-bold">{p.name ?? 'No name'}</span>
                  <a
                    href={`mailto:${p.email}`}
                    className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                  >
                    <Mail className="size-3.5" aria-hidden /> {p.email}
                  </a>
                  {p.phone ? (
                    <a
                      href={`tel:${p.phone}`}
                      className="inline-flex items-center gap-1.5 text-sm text-primary tabular-nums hover:underline"
                    >
                      <Phone className="size-3.5" aria-hidden /> {formatE164(p.phone)}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">No parent linked.</p>
          )}
        </div>
      </Card>
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-1">
      <dt className="text-muted">{label}:</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}

/** /admin/students/[id]/exams/[attemptId]: the parent's mock-test review, for staff. */
export function StaffExamReviewScreen({ id, attemptId }: { id: string; attemptId: string }) {
  return (
    <StudentScopeProvider scope={STAFF_SCOPE}>
      <ExamReviewScreen childId={id} attemptId={attemptId} />
    </StudentScopeProvider>
  );
}
