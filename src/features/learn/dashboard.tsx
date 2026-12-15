'use client';

import { AssignmentsTeaser } from '@/features/assignments/student-screens';
import { gradeName } from '@/shared/copy/grade';
import { daysUntil } from '@/shared/sat';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Clock,
  Sparkles,
  Target,
  Timer,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import type { StudentDashboard } from '@/shared/types';
import {
  Badge,
  ButtonLink,
  Card,
  CardLink,
  Page,
  ProgressBar,
  ProgressRing,
  SectionHeader,
  StudentAvatar,
} from '@/components/ui';
import { StreakFlame } from '@/features/student/celebrate';
import { QueryView, SubjectIcon, WeekChart } from '@/features/student/components';
import { firstName, gradeBand, greeting, minutes, plural, tint } from '@/features/student/format';
import { cn } from '@/lib/cn';
import { AchievementIcon } from '@/features/progress/achievement-icon';
import { useDashboard } from './hooks';
import { recommendationAction, recommendationHref } from './links';

export function DashboardScreen() {
  const query = useDashboard();
  return (
    <Page>
      <QueryView query={query} loadingLabel="Getting your day ready…">
        {(d) => <Dashboard data={d} />}
      </QueryView>
    </Page>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">{children}</p>;
}

export function Dashboard({ data }: { data: StudentDashboard }) {
  const { student, progress } = data;
  const band = gradeBand(student.grade.level);
  const hour = new Date().getHours();
  const goal = Math.max(1, progress.dailyGoalMinutes || student.dailyGoalMinutes || 1);
  const goalFraction = progress.todayMinutes / goal;
  const lvl = progress.level;
  const levelFraction = lvl.xpForNextLevel > 0 ? lvl.xpIntoLevel / lvl.xpForNextLevel : 0;

  return (
    <div className={cn('flex flex-col gap-8', band === 'young' && 'text-[17px]')}>
      {/* Greeting */}
      <header className="flex flex-wrap items-center gap-4">
        <StudentAvatar avatar={student.avatar} size={band === 'young' ? 68 : 60} />
        <div className="flex min-w-0 flex-1 flex-col">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {greeting(hour)}, {firstName(student.displayName)}!
          </h1>
          <p className="text-muted">
            {gradeName(student.grade.level, student.country.gradeLabel)} · Here’s your plan for
            today.
          </p>
        </div>
        <TestCountdown targetScore={student.targetScore} testDate={student.testDate} />
      </header>

      <AssignmentsTeaser hideWhenIdle />

      {/* Today strip */}
      <section aria-label="Today" className="grid gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-4">
          <ProgressRing
            value={goalFraction}
            label="Daily goal progress"
            color={goalFraction >= 1 ? 'var(--color-success)' : 'var(--color-primary)'}
          >
            <Target
              className={cn('size-6', goalFraction >= 1 ? 'text-success' : 'text-primary')}
              aria-hidden
            />
          </ProgressRing>
          <div>
            <p className="text-xs font-bold tracking-wide text-muted uppercase">Daily goal</p>
            <p className="text-lg font-extrabold">
              {progress.todayMinutes} / {goal} min
            </p>
            <p className="text-sm text-muted">
              {goalFraction >= 1
                ? 'Goal reached. Nice work.'
                : `${minutes(Math.max(0, goal - progress.todayMinutes))} to go`}
            </p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <span className="flex size-[72px] items-center justify-center rounded-full bg-warning-soft">
            <StreakFlame
              days={progress.streak.current}
              activeToday={progress.streak.activeToday}
              size="lg"
            />
          </span>
          <div>
            <p className="text-xs font-bold tracking-wide text-muted uppercase">Streak</p>
            <p className="text-lg font-extrabold">{plural(progress.streak.current, 'day')}</p>
            <p className="text-sm text-muted">
              {progress.streak.activeToday
                ? 'You’ve learned today!'
                : progress.streak.current > 0
                  ? 'Learn today to keep it going'
                  : 'Start a streak today'}
            </p>
          </div>
        </Card>
        <Card className="flex flex-col justify-center gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-xs font-bold tracking-wide text-muted uppercase">
              Level {lvl.level}
            </p>
            <Badge tone="warning">{lvl.totalXp} XP</Badge>
          </div>
          <p className="text-lg font-extrabold">{lvl.title}</p>
          <ProgressBar
            value={levelFraction}
            label={`Level progress: ${lvl.xpIntoLevel} of ${lvl.xpForNextLevel} XP`}
            color="bg-warning"
          />
          <p className="text-xs text-muted">
            {Math.max(0, lvl.xpForNextLevel - lvl.xpIntoLevel)} XP to level {lvl.level + 1}
          </p>
        </Card>
      </section>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div className="flex min-w-0 flex-col gap-8">
          {/* Continue learning */}
          <section className="flex flex-col gap-3">
            <SectionHeader title="Continue learning" />
            {data.continueLearning ? (
              <CardLink
                href={`/student/lesson/${data.continueLearning.lessonId}`}
                className="flex items-center gap-4"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft">
                  <BookOpen className="size-6 text-primary" aria-hidden />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <p className="text-xs font-bold text-muted">
                    {data.continueLearning.subjectName} · {data.continueLearning.chapterTitle}
                  </p>
                  <p className="truncate text-lg font-extrabold">{data.continueLearning.title}</p>
                  <ProgressBar
                    value={
                      data.continueLearning.sectionsTotal
                        ? data.continueLearning.sectionsCompleted /
                          data.continueLearning.sectionsTotal
                        : 0
                    }
                    label="Lesson progress"
                    size="sm"
                  />
                </div>
                <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden />
              </CardLink>
            ) : (
              <Empty>
                No lesson in progress.{' '}
                <Link href="/student/learn" className="font-bold text-primary hover:underline">
                  Pick a subject
                </Link>{' '}
                to start one!
              </Empty>
            )}
          </section>

          {/* Daily challenge */}
          <DailyChallengeCard data={data} />

          {/* Recommendations */}
          <section className="flex flex-col gap-3">
            <SectionHeader title="Recommended for you" />
            {data.recommendations.length ? (
              <ul className="flex flex-col gap-3">
                {[...data.recommendations]
                  .sort((a, b) => b.priority - a.priority)
                  .slice(0, 4)
                  .map((r, i) => (
                    <li key={`${r.kind}-${i}`}>
                      <Card className="flex flex-wrap items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-success-soft">
                          <Sparkles className="size-5 text-success-ink" aria-hidden />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-extrabold">{r.title}</p>
                          <p className="text-sm text-muted">{r.reason}</p>
                        </div>
                        <ButtonLink href={recommendationHref(r)} variant="secondary" size="sm">
                          {recommendationAction(r.kind)}
                        </ButtonLink>
                      </Card>
                    </li>
                  ))}
              </ul>
            ) : (
              <Empty>
                Once you’ve done some lessons and practice, we’ll suggest what to do next.
              </Empty>
            )}
          </section>

          {/* Subjects */}
          <section className="flex flex-col gap-3">
            <SectionHeader
              title="Your subjects"
              action={
                <Link
                  href="/student/learn"
                  className="text-sm font-bold text-primary hover:underline"
                >
                  See all
                </Link>
              }
            />
            {data.subjects.length ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {data.subjects.map((s) => (
                  <Link
                    key={s.subject.id}
                    href={`/student/learn/${s.subject.id}`}
                    className="flex flex-col gap-3 rounded-card border border-border p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-raised"
                    style={{ background: tint(s.subject.color, 0.08) }}
                  >
                    <div className="flex items-center gap-3">
                      <SubjectIcon icon={s.subject.icon} color={s.subject.color} />
                      <div className="min-w-0">
                        <p className="truncate text-lg font-extrabold">{s.subject.name}</p>
                        <p className="text-sm text-muted">{plural(s.chapterCount, 'chapter')}</p>
                      </div>
                    </div>
                    <ProgressBar
                      value={s.lessonsTotal ? s.lessonsCompleted / s.lessonsTotal : 0}
                      label={`${s.subject.name} lessons completed`}
                      size="sm"
                    />
                    <p className="text-xs font-bold text-muted">
                      {s.lessonsCompleted} of {s.lessonsTotal} lessons done
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <Empty>Your subjects will appear here soon.</Empty>
            )}
          </section>
        </div>

        <aside className="flex min-w-0 flex-col gap-8">
          <section className="flex flex-col gap-3">
            <SectionHeader title="This week" />
            <Card>
              <WeekChart days={progress.week} metric="minutes" goal={goal} />
            </Card>
          </section>

          <section className="flex flex-col gap-3">
            <SectionHeader
              title="Mock tests"
              action={
                <Link
                  href="/student/exams"
                  className="text-sm font-bold text-primary hover:underline"
                >
                  All tests
                </Link>
              }
            />
            {data.upcomingExams.length ? (
              <ul className="flex flex-col gap-3">
                {data.upcomingExams.slice(0, 3).map((e) => (
                  <li key={e.id}>
                    <CardLink
                      href={`/student/exams/${e.id}`}
                      className="flex items-center gap-3 p-4"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-info-soft">
                        <Timer className="size-5 text-info-ink" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-extrabold">{e.title}</p>
                        <p className="text-xs text-muted">
                          {e.durationMinutes} min · {plural(e.totalQuestions, 'question')}
                        </p>
                      </div>
                      {e.inProgressAttemptId ? <Badge tone="warning">In progress</Badge> : null}
                    </CardLink>
                  </li>
                ))}
              </ul>
            ) : (
              <Empty>No mock tests right now. Keep practicing and they’ll show up here.</Empty>
            )}
          </section>

          <section className="flex flex-col gap-3">
            <SectionHeader
              title="Recent badges"
              action={
                <Link
                  href="/student/achievements"
                  className="text-sm font-bold text-primary hover:underline"
                >
                  All badges
                </Link>
              }
            />
            {data.recentAchievements.length ? (
              <ul className="flex flex-wrap gap-2">
                {data.recentAchievements.slice(0, 6).map((a) => (
                  <li
                    key={a.id}
                    className="inline-flex items-center gap-1.5 rounded-full bg-grape-soft px-3 py-1.5 text-sm font-bold"
                  >
                    <AchievementIcon icon={a.icon} size={24} />
                    {a.name}
                  </li>
                ))}
              </ul>
            ) : (
              <Empty>
                Your first badge is waiting. Finish a lesson or a practice set to earn one.
              </Empty>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

function DailyChallengeCard({ data }: { data: StudentDashboard }) {
  const dc = data.dailyChallenge;
  const href =
    dc.sessionId && !dc.completed
      ? `/student/practice/${dc.sessionId}`
      : '/student/practice?start=daily';
  return (
    <section className="flex flex-col gap-3">
      <SectionHeader title="Daily challenge" />
      <Card
        tone={dc.completed ? 'success' : 'warning'}
        className="flex flex-wrap items-center gap-4"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-surface">
          {dc.completed ? (
            <CalendarCheck className="size-6 text-success-ink" aria-hidden />
          ) : (
            <Zap className="size-6 text-warning-ink" aria-hidden />
          )}
        </span>
        <div className="min-w-0 flex-1">
          {dc.completed ? (
            <>
              <p className="font-extrabold">Done for today</p>
              <p className="text-sm text-ink-secondary">
                You got {dc.correct ?? 0} of {dc.questionCount} right. Come back tomorrow for a new
                one.
              </p>
            </>
          ) : dc.questionCount > 0 ? (
            <>
              <p className="font-extrabold">
                {dc.sessionId
                  ? 'Finish today’s challenge'
                  : `${plural(dc.questionCount, 'question')} waiting for you`}
              </p>
              <p className="flex items-center gap-1 text-sm text-ink-secondary">
                <Clock className="size-4" aria-hidden /> A quick daily brain workout
              </p>
            </>
          ) : (
            <>
              <p className="font-extrabold">Today’s challenge is on its way</p>
              <p className="text-sm text-ink-secondary">Check back a little later.</p>
            </>
          )}
        </div>
        {!dc.completed && dc.questionCount > 0 ? (
          <ButtonLink href={href} size="sm">
            {dc.sessionId ? 'Continue' : 'Start'}
          </ButtonLink>
        ) : null}
      </Card>
    </section>
  );
}

/** Target score and days until the test, when the parent has set them. */
function TestCountdown({
  targetScore,
  testDate,
}: {
  targetScore: number | null;
  testDate: string | null;
}) {
  if (!targetScore && !testDate) return null;
  const days = testDate ? daysUntil(testDate, new Date().toLocaleDateString('en-CA')) : null;
  return (
    <div className="flex items-stretch gap-3">
      {days !== null && days >= 0 ? (
        <div className="rounded-2xl bg-night px-4 py-2.5 text-white">
          <p className="text-[11px] font-bold tracking-wide text-white/60 uppercase">Test day</p>
          <p className="font-display text-2xl leading-tight font-extrabold">
            {days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `${days} days`}
          </p>
        </div>
      ) : null}
      {targetScore ? (
        <div className="rounded-2xl border border-border bg-surface px-4 py-2.5">
          <p className="text-[11px] font-bold tracking-wide text-muted uppercase">Target</p>
          <p className="font-display text-2xl leading-tight font-extrabold text-primary">
            {targetScore}
          </p>
        </div>
      ) : null}
    </div>
  );
}
