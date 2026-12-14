'use client';

import { BookOpen, CheckCircle2, ClipboardCheck, Clock, Target, Trophy } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type {
  PerformanceEntry,
  StudentPerformanceReport,
  StudentProgressReport,
} from '@/shared/types';
import {
  Badge,
  Card,
  Page,
  PageHeader,
  ProgressBar,
  ProgressRing,
  SectionHeader,
  Segmented,
  Stat,
} from '@/components/ui';
import { StreakFlame } from '@/features/student/celebrate';
import { QueryView, WeekChart } from '@/features/student/components';
import {
  BAND_META,
  minutes,
  percent,
  percentValue,
  plural,
  score,
  shortDate,
} from '@/features/student/format';
import { usePerformance, useProgressReport } from './hooks';

type Metric = 'minutes' | 'xp' | 'questionsAttempted';

export function ProgressScreen() {
  const progress = useProgressReport();
  const performance = usePerformance();
  return (
    <Page>
      <PageHeader
        eyebrow="Me"
        title="My progress"
        subtitle="See how far you’ve come. Every practice set counts."
      />
      <QueryView query={progress} loadingLabel="Loading your progress…">
        {(p) => <ProgressOverview report={p} />}
      </QueryView>
      <section className="flex flex-col gap-4">
        <SectionHeader title="How I’m doing" />
        <QueryView query={performance} loadingLabel="Loading…">
          {(perf) => <PerformanceView report={perf} />}
        </QueryView>
      </section>
    </Page>
  );
}

function ProgressOverview({ report: p }: { report: StudentProgressReport }) {
  const [metric, setMetric] = useState<Metric>('minutes');
  const goal = Math.max(1, p.dailyGoalMinutes);
  const lvl = p.level;
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold tracking-wide text-muted uppercase">
              Level {lvl.level}
            </p>
            <Badge tone="warning">{lvl.totalXp} XP</Badge>
          </div>
          <p className="text-xl font-extrabold">{lvl.title}</p>
          <ProgressBar
            value={lvl.xpForNextLevel ? lvl.xpIntoLevel / lvl.xpForNextLevel : 0}
            label={`${lvl.xpIntoLevel} of ${lvl.xpForNextLevel} XP to the next level`}
            color="bg-warning"
            size="lg"
          />
          <p className="text-sm text-muted">
            {lvl.xpIntoLevel} / {lvl.xpForNextLevel} XP to level {lvl.level + 1}
          </p>
        </Card>
        <Card className="flex items-center gap-4">
          <span className="flex size-[72px] items-center justify-center rounded-full bg-warning-soft">
            <StreakFlame days={p.streak.current} activeToday={p.streak.activeToday} size="lg" />
          </span>
          <div>
            <p className="text-xs font-bold tracking-wide text-muted uppercase">Streak</p>
            <p className="text-xl font-extrabold">{plural(p.streak.current, 'day')}</p>
            <p className="text-sm text-muted">Longest: {plural(p.streak.longest, 'day')}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <ProgressRing
            value={p.todayMinutes / goal}
            label="Today’s goal"
            color={p.todayMinutes >= goal ? 'var(--color-success)' : 'var(--color-primary)'}
          >
            <Target className="size-6 text-primary" aria-hidden />
          </ProgressRing>
          <div>
            <p className="text-xs font-bold tracking-wide text-muted uppercase">Today</p>
            <p className="text-xl font-extrabold">
              {p.todayMinutes} / {goal} min
            </p>
            <p className="text-sm text-muted">
              {p.todayMinutes >= goal ? 'Goal reached' : 'Keep going'}
            </p>
          </div>
        </Card>
      </div>

      <Card className="grid grid-cols-2 gap-5 sm:grid-cols-4">
        <Stat
          icon={CheckCircle2}
          tone="success"
          value={p.totals.questionsCorrect}
          label={`correct of ${p.totals.questionsAttempted} answered`}
        />
        <Stat
          icon={Target}
          tone="primary"
          value={p.totals.accuracy === null ? '–' : percent(p.totals.accuracy)}
          label="accuracy"
        />
        <Stat
          icon={BookOpen}
          tone="info"
          value={p.totals.lessonsCompleted}
          label="lessons finished"
        />
        <Stat
          icon={ClipboardCheck}
          tone="warning"
          value={p.totals.examsCompleted}
          label="mock tests done"
        />
        <Stat
          icon={Clock}
          tone="primary"
          value={minutes(p.totals.learningMinutes)}
          label="time learning"
        />
        <Stat
          icon={Trophy}
          tone="warning"
          value={`${p.achievementsEarned}/${p.achievementsTotal}`}
          label="badges"
        />
      </Card>

      <Card className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold">Last 7 days</h2>
          <Segmented<Metric>
            label="Chart shows"
            value={metric}
            onChange={setMetric}
            options={[
              { value: 'minutes', label: 'Minutes' },
              { value: 'xp', label: 'XP' },
              { value: 'questionsAttempted', label: 'Questions' },
            ]}
          />
        </div>
        <WeekChart days={p.week} metric={metric} goal={metric === 'minutes' ? goal : undefined} />
      </Card>
    </div>
  );
}

function BandList({ title, entries }: { title: string; entries: PerformanceEntry[] }) {
  if (!entries.length) return null;
  return (
    <Card className="flex flex-col gap-3">
      <h3 className="font-extrabold">{title}</h3>
      <ul className="flex flex-col divide-y divide-border">
        {entries.map((e) => {
          const meta = BAND_META[e.band];
          return (
            <li key={e.id} className="flex flex-wrap items-center gap-3 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="font-bold">{e.name}</p>
                <p className="text-xs text-muted">
                  {e.band === 'NOT_ENOUGH_DATA'
                    ? 'Practice a few more questions to see how you’re doing'
                    : `${e.correct} of ${e.attempted} correct${e.accuracy !== null ? ` · ${percent(e.accuracy)}` : ''}`}
                </p>
              </div>
              <Badge tone={meta.tone}>{meta.label}</Badge>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function PerformanceView({ report }: { report: StudentPerformanceReport }) {
  const empty = !report.subjects.length && !report.chapters.length && !report.topics.length;
  return (
    <div className="flex flex-col gap-4">
      {empty ? (
        <p className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">
          Once you’ve practiced some questions, you’ll see your strong topics and the ones to work
          on here.
        </p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <BandList title="Subjects" entries={report.subjects} />
          <BandList title="Chapters" entries={report.chapters} />
          <BandList title="Topics" entries={report.topics} />
        </div>
      )}
      <Card className="flex flex-col gap-3">
        <h3 className="font-extrabold">Mock test results</h3>
        {report.exams.length ? (
          <ul className="flex flex-col divide-y divide-border">
            {report.exams.map((x) => (
              <li key={x.attemptId}>
                <Link
                  href={`/student/results/${x.attemptId}`}
                  className="flex items-center gap-3 py-2.5 hover:text-primary"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{x.title}</p>
                    <p className="text-xs text-muted">{shortDate(x.submittedAt)}</p>
                  </div>
                  <span className="text-sm font-bold">
                    {score(x.score)}/{score(x.maxScore)}
                  </span>
                  <Badge tone="primary">{percentValue(x.percentage)}</Badge>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">
            No mock tests yet. When you finish one, your score shows up here.
          </p>
        )}
      </Card>
    </div>
  );
}
