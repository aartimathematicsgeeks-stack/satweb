'use client';

import { ChildAssignmentsPanel } from '@/features/assignments/parent-screens';
import {
  ArrowRight,
  BookOpenCheck,
  FileText,
  Flame,
  Pencil,
  Play,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { useChildMistakeSummary } from '@/features/mistakes/hooks';
import { LeakageCard } from '@/features/mistakes/leakage';
import type {
  AchievementDto,
  ExamAttemptListItem,
  RecommendationDto,
  StudentProgressReport,
  StudentSummary,
} from '@/shared/types';
import {
  Badge,
  Banner,
  ButtonLink,
  Button,
  Card,
  ErrorState,
  ProgressBar,
  ProgressRing,
  Segmented,
  Skeleton,
  StudentAvatar,
} from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { cn } from '@/lib/cn';
import {
  formatDate,
  formatMinutes,
  formatPercent,
  formatPercentage,
  goalLabel,
  goalProgress,
  gradeLabel,
  levelProgress,
  overallAccuracy,
  scoreTone,
  streakLabel,
} from '../format';
import {
  useChildAchievements,
  useChildActivity,
  useChildClasses,
  useChildOverview,
  useChildPerformance,
  useOpenLearningProfile,
} from '../hooks';
import { AchievementIcon, badgeTiers, nextBadges } from '@/features/progress/achievement-icon';
import { PracticeLevelPanel } from '../practice-level';
import { useStudentScope } from '../student-scope';
import { ActivityChart } from './activity-chart';
import { PerformanceBreakdown } from './performance-breakdown';

function Panel({
  title,
  action,
  children,
  className,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card
      as="section"
      className={cn('flex flex-col gap-5 p-5 sm:p-6', className)}
      aria-label={title}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold">{title}</h2>
        {action}
      </div>
      {children}
    </Card>
  );
}

function PanelSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="flex flex-col gap-3" role="status" aria-label="Loading">
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className="h-5 w-full" />
      ))}
    </div>
  );
}

/** Full progress dashboard for one child (used by /parent/children/[id] and /parent/progress). */
export function ChildProgressView({
  childId,
  showHeader = true,
}: {
  childId: string;
  showHeader?: boolean;
}) {
  const { staff } = useStudentScope();
  const classes = useChildClasses(childId);
  // '' = the class the child is in now; otherwise an earlier class being looked back at.
  const [grade, setGrade] = useState('');
  const viewing = grade || undefined;
  const overview = useChildOverview(childId, viewing);
  const performance = useChildPerformance(childId, viewing);
  const achievements = useChildAchievements(childId, viewing);
  const [days, setDays] = useState<'7' | '30'>('7');
  const activity = useChildActivity(childId, Number(days), viewing);

  if (overview.isError)
    return (
      <ErrorState
        error={new Error(errorMessage(overview.error))}
        onRetry={() => void overview.refetch()}
      />
    );

  const student = overview.data?.student;
  const progress = overview.data?.progress;
  const classLabel = (level: number) =>
    student ? gradeLabel({ grade: { ...student.grade, level }, country: student.country }) : '';
  const earlier = classes.data?.find((c) => c.gradeId === grade && !c.current);
  const past = earlier ? classLabel(earlier.level) : null;
  const now = student ? gradeLabel(student) : '';

  return (
    <div className="flex flex-col gap-6">
      {showHeader ? (
        student ? (
          <ChildHeader student={student} />
        ) : (
          <Skeleton className="h-28 w-full rounded-card" />
        )
      ) : null}

      {student && classes.data && classes.data.length > 1 ? (
        <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-extrabold">Progress by program</h2>
            <p className="text-sm text-muted">
              Each program keeps its own badges, levels and results.
            </p>
          </div>
          <Segmented<string>
            label="Choose a program"
            value={grade}
            onChange={setGrade}
            options={classes.data.map((c) => ({
              value: c.current ? '' : c.gradeId,
              label: c.current ? `${classLabel(c.level)} (now)` : classLabel(c.level),
            }))}
          />
        </Card>
      ) : null}

      {past && student ? (
        <Banner tone="info">
          You’re looking back at {past}. {student.displayName} is in {now} now, so these are the{' '}
          {past} results, kept just as they were.
        </Banner>
      ) : null}

      {progress && student ? (
        <StatTiles progress={progress} student={student} past={!!past} />
      ) : (
        <Skeleton className="h-32 w-full rounded-card" />
      )}

      {student && overview.data && !past && !staff ? (
        <PracticeLevelPanel student={student} suggestion={overview.data.levelSuggestion} />
      ) : null}

      {!past ? <ChildLeakage childId={childId} /> : null}

      <Panel
        title="Activity"
        action={
          <Segmented<'7' | '30'>
            label="Activity period"
            value={days}
            onChange={setDays}
            options={[
              { value: '7', label: '7 days' },
              { value: '30', label: '30 days' },
            ]}
          />
        }
      >
        {activity.isError ? (
          <Banner
            tone="danger"
            action={
              <Button size="sm" variant="secondary" onClick={() => void activity.refetch()}>
                Retry
              </Button>
            }
          >
            {errorMessage(activity.error)}
          </Banner>
        ) : activity.data ? (
          <>
            <ActivityChart
              points={activity.data.daily}
              goalMinutes={student?.dailyGoalMinutes}
              title={
                past
                  ? `Learning minutes, the last ${days} days of ${past}`
                  : `Learning minutes, last ${days} days`
              }
            />
            {activity.data.items.length > 0 ? (
              <div className="flex flex-col gap-2 border-t border-border pt-4">
                <h3 className="text-sm font-bold text-muted">Recent activity</h3>
                <ul className="flex flex-col divide-y divide-border">
                  {activity.data.items.slice(0, 6).map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-2.5"
                    >
                      <span className="font-semibold">
                        {item.title}
                        {item.detail ? (
                          <span className="font-normal text-muted"> · {item.detail}</span>
                        ) : null}
                      </span>
                      <span className="text-sm text-muted">
                        {formatDate(item.occurredAt, {
                          day: 'numeric',
                          month: 'short',
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </>
        ) : (
          <PanelSkeleton lines={4} />
        )}
      </Panel>

      <div className={cn('grid gap-6', !past && 'lg:grid-cols-2')}>
        {past ? null : (
          <Panel title="Recommendations">
            {overview.data ? (
              <Recommendations items={overview.data.recommendations} />
            ) : (
              <PanelSkeleton />
            )}
          </Panel>
        )}
        <Panel title={past ? `Mock tests in ${past}` : 'Recent mock tests'}>
          {overview.data ? (
            <RecentExams childId={childId} exams={overview.data.recentExams} />
          ) : (
            <PanelSkeleton />
          )}
        </Panel>
      </div>

      {past || staff ? null : <ChildAssignmentsPanel childId={childId} />}

      <Panel title="Subjects, chapters & topics">
        {performance.isError ? (
          <Banner
            tone="danger"
            action={
              <Button size="sm" variant="secondary" onClick={() => void performance.refetch()}>
                Retry
              </Button>
            }
          >
            {errorMessage(performance.error)}
          </Banner>
        ) : performance.data ? (
          <PerformanceBreakdown report={performance.data} />
        ) : (
          <PanelSkeleton lines={5} />
        )}
      </Panel>

      <Panel
        title="Achievements"
        action={
          progress ? (
            <span className="text-sm font-bold text-muted">
              {progress.achievementsEarned} of {progress.achievementsTotal} earned
            </span>
          ) : undefined
        }
      >
        {achievements.isError ? (
          <Banner tone="danger">{errorMessage(achievements.error)}</Banner>
        ) : achievements.data ? (
          <Achievements items={achievements.data} />
        ) : (
          <PanelSkeleton />
        )}
      </Panel>
    </div>
  );
}

export function ChildHeader({ student }: { student: StudentSummary }) {
  const open = useOpenLearningProfile();
  return (
    <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <StudentAvatar avatar={student.avatar} size={64} />
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-2xl font-extrabold tracking-tight">{student.displayName}</h1>
          <p className="text-muted">
            {gradeLabel(student)} · {student.curriculum.name}
          </p>
          {student.examinations.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {student.examinations.map((e) => (
                <Badge key={e.id} tone="primary">
                  {e.name}
                </Badge>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          <Button icon={Play} loading={open.isPending} onClick={() => open.mutate(student.id)}>
            Open learning profile
          </Button>
          <ButtonLink
            href={`/parent/children/${student.id}/edit`}
            variant="secondary"
            icon={Pencil}
          >
            Edit
          </ButtonLink>
          <ButtonLink
            href={`/parent/children/${student.id}/printables`}
            variant="secondary"
            icon={FileText}
          >
            Worksheets & papers
          </ButtonLink>
        </div>
        <div aria-live="polite">
          {open.isError ? (
            <p className="text-sm font-semibold text-danger-ink">{errorMessage(open.error)}</p>
          ) : null}
        </div>
      </div>
    </Card>
  );
}

function Tile({
  icon: Icon,
  tone,
  label,
  value,
  children,
}: {
  icon: typeof Flame;
  tone: string;
  label: string;
  value: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-5 shadow-card">
      <div className="flex items-center gap-2.5">
        <span className={cn('flex size-9 items-center justify-center rounded-xl', tone)}>
          <Icon className="size-[18px]" aria-hidden />
        </span>
        <span className="text-sm font-bold text-muted">{label}</span>
      </div>
      <div className="text-2xl font-extrabold tracking-tight">{value}</div>
      {children}
    </div>
  );
}

export function StatTiles({
  progress,
  student,
  past = false,
}: {
  progress: StudentProgressReport;
  student: StudentSummary;
  /** An earlier class: no "today", and its best streak instead of a current one. */
  past?: boolean;
}) {
  const acc = overallAccuracy(progress.totals);
  const goal = goalProgress(
    progress.todayMinutes,
    progress.dailyGoalMinutes || student.dailyGoalMinutes,
  );
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Tile
        icon={Sparkles}
        tone="bg-grape-soft text-grape"
        label="Level"
        value={<>Level {progress.level.level}</>}
      >
        <p className="-mt-2 text-sm text-muted">{progress.level.title}</p>
        <ProgressBar
          value={levelProgress(progress.level)}
          label="Progress to next level"
          color="bg-grape"
          size="sm"
        />
        <p className="text-xs text-muted">
          {progress.level.xpIntoLevel} / {progress.level.xpForNextLevel} XP to level{' '}
          {progress.level.level + 1} · {progress.level.totalXp} XP total
        </p>
      </Tile>
      {past ? (
        <Tile
          icon={Flame}
          tone="bg-warning-soft text-warning-ink"
          label="Longest streak"
          value={streakLabel(progress.streak.longest)}
        >
          <p className="-mt-2 text-sm text-muted">Days in a row in this class</p>
        </Tile>
      ) : (
        <Tile
          icon={Flame}
          tone="bg-warning-soft text-warning-ink"
          label="Streak"
          value={streakLabel(progress.streak.current)}
        >
          <p className="-mt-2 text-sm text-muted">
            Longest {streakLabel(progress.streak.longest)} ·{' '}
            {progress.streak.activeToday ? 'active today' : 'not yet today'}
          </p>
        </Tile>
      )}
      {past ? (
        <Tile
          icon={Target}
          tone="bg-success-soft text-success-ink"
          label="Learning time"
          value={formatMinutes(progress.totals.learningMinutes)}
        >
          <p className="-mt-2 text-sm text-muted">In total, in this class</p>
        </Tile>
      ) : (
        <Tile
          icon={Target}
          tone="bg-success-soft text-success-ink"
          label="Today"
          value={goalLabel(
            progress.todayMinutes,
            progress.dailyGoalMinutes || student.dailyGoalMinutes,
          )}
        >
          <ProgressBar
            value={goal}
            label="Today’s goal progress"
            color={goal >= 1 ? 'bg-success' : 'bg-primary'}
            size="sm"
          />
          <p className="text-xs text-muted">
            {formatMinutes(progress.totals.learningMinutes)} learning in total
          </p>
        </Tile>
      )}
      <Tile
        icon={BookOpenCheck}
        tone="bg-info-soft text-info-ink"
        label="Accuracy"
        value={
          <span className={acc.enough ? undefined : 'text-lg text-ink-secondary'}>{acc.value}</span>
        }
      >
        <p className="-mt-2 text-sm text-muted">{acc.detail}</p>
        <p className="text-xs text-muted">
          {progress.totals.lessonsCompleted}{' '}
          {progress.totals.lessonsCompleted === 1 ? 'lesson' : 'lessons'} ·{' '}
          {progress.totals.examsCompleted} mock{' '}
          {progress.totals.examsCompleted === 1 ? 'test' : 'tests'} completed
        </p>
      </Tile>
    </div>
  );
}

function Recommendations({ items }: { items: RecommendationDto[] }) {
  if (items.length === 0)
    return (
      <p className="text-muted">
        No recommendations yet. They appear once there’s enough practice to base them on.
      </p>
    );
  return (
    <ul className="flex flex-col gap-3">
      {[...items]
        .sort((a, b) => b.priority - a.priority)
        .slice(0, 5)
        .map((r, i) => (
          <li
            key={`${r.kind}-${i}`}
            className="flex flex-col gap-1 rounded-xl bg-surface-muted p-4"
          >
            <p className="font-bold">{r.parentMessage || r.title}</p>
            <p className="text-sm text-ink-secondary">{r.reason}</p>
            {r.evidence.attempted !== undefined ? (
              <p className="text-xs text-muted">
                Based on {r.evidence.attempted} {r.evidence.attempted === 1 ? 'answer' : 'answers'}
                {r.evidence.correct !== undefined ? `, ${r.evidence.correct} correct` : ''}
                {r.evidence.accuracy !== undefined
                  ? ` (${formatPercent(r.evidence.accuracy)})`
                  : ''}
              </p>
            ) : r.evidence.daysSincePractice !== undefined ? (
              <p className="text-xs text-muted">
                Last practiced {r.evidence.daysSincePractice}{' '}
                {r.evidence.daysSincePractice === 1 ? 'day' : 'days'} ago
              </p>
            ) : null}
          </li>
        ))}
    </ul>
  );
}

function RecentExams({ childId, exams }: { childId: string; exams: ExamAttemptListItem[] }) {
  const { childHref } = useStudentScope();
  const done = exams.filter((e) => e.status === 'SUBMITTED' || e.status === 'AUTO_SUBMITTED');
  const inProgress = exams.length - done.length;
  if (done.length === 0) {
    return (
      <p className="text-muted">
        {inProgress > 0
          ? 'A mock test is in progress. Results appear here once it’s submitted.'
          : 'No mock tests taken yet.'}
      </p>
    );
  }
  return (
    <ul className="flex flex-col divide-y divide-border">
      {done.map((e) => (
        <li key={e.id}>
          <Link
            href={`${childHref(childId)}/exams/${e.id}`}
            className="group flex min-h-14 items-center justify-between gap-3 py-3"
          >
            <div className="min-w-0">
              <p className="truncate font-bold group-hover:text-primary">{e.title}</p>
              <p className="text-sm text-muted">
                {formatDate(e.submittedAt)}
                {e.score !== null && e.maxScore !== null
                  ? ` · ${e.score} / ${e.maxScore} marks`
                  : ''}
                {e.status === 'AUTO_SUBMITTED' ? ' · submitted when time ran out' : ''}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                tone={scoreTone(e.percentage) === 'primary' ? 'primary' : scoreTone(e.percentage)}
              >
                {formatPercentage(e.percentage)}
              </Badge>
              <ArrowRight className="size-4 text-muted group-hover:text-primary" aria-hidden />
              <span className="sr-only">Review</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Achievements({ items }: { items: AchievementDto[] }) {
  if (items.length === 0) return <p className="text-muted">No achievements available yet.</p>;
  const earned = items
    .filter((a) => a.earnedAt)
    .sort((a, b) => (b.earnedAt ?? '').localeCompare(a.earnedAt ?? ''));
  const next = nextBadges(items);
  const tiers = badgeTiers(items);
  return (
    <div className="flex flex-col gap-5">
      {earned.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {earned.map((a) => (
            <li
              key={a.id}
              className="flex flex-col items-center gap-1.5 rounded-xl bg-surface-muted p-4 text-center"
            >
              <AchievementIcon icon={a.icon} tier={tiers.get(a.id)} size={64} />
              <span className="font-bold">{a.name}</span>
              <span className="text-xs text-muted">{formatDate(a.earnedAt)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted">
          <Trophy className="mr-1 inline size-4" aria-hidden /> No achievements earned yet.
        </p>
      )}
      {next.length > 0 ? (
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-bold text-muted">Working towards</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {next.map((a) => (
              <li
                key={a.id}
                className="flex items-center gap-3 rounded-xl border border-border p-3"
              >
                <ProgressRing value={a.progress} size={44} stroke={5} label={`${a.name} progress`}>
                  <AchievementIcon icon={a.icon} tier={tiers.get(a.id)} size={26} />
                </ProgressRing>
                <div className="min-w-0">
                  <p className="font-bold">{a.name}</p>
                  <p className="text-xs text-muted">{a.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/** Mistake Detective for parents: where points leak and how many mistakes are fixed. */
function ChildLeakage({ childId }: { childId: string }) {
  const summary = useChildMistakeSummary(childId);
  if (summary.isPending) return <Skeleton className="h-48 w-full rounded-card" />;
  if (!summary.data) return null;
  return <LeakageCard summary={summary.data} audience="parent" />;
}
