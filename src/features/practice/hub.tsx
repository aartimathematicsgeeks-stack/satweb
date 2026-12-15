'use client';

import {
  ArrowRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Flame,
  History,
  Shuffle,
  Target,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { PRACTICE_LEVEL_INFO, PRACTICE_MAX_QUESTIONS, type PracticeMode } from '@/shared/constants';
import type { CreatePracticeSessionInput } from '@/shared/validation';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  Page,
  PageHeader,
  SectionHeader,
  Segmented,
  Select,
  Skeleton,
} from '@/components/ui';
import { useChapter, useChapters, useSubjects } from '@/features/learn/hooks';
import { AskParent, QueryView } from '@/features/student/components';
import { friendlyError } from '@/features/student/errors';
import { PRACTICE_MODE_LABEL, shortDate } from '@/features/student/format';
import { useStudent } from '@/features/student/use-student';
import { cn } from '@/lib/cn';
import { useDailyChallenge, usePracticeHistory, useStartPractice } from './hooks';

type Count = '15' | '30' | '50' | 'all';
const COUNT_OPTIONS: { value: Count; label: string }[] = [
  { value: '15', label: '15' },
  { value: '30', label: '30' },
  { value: '50', label: '50' },
  { value: 'all', label: 'All' },
];
const countOf = (c: Count) => (c === 'all' ? PRACTICE_MAX_QUESTIONS : Number(c));

type Starter = ReturnType<typeof useStartPractice>;

/** Friendly card for a failed start (no questions / plan limit / other). */
function StartProblemCard({ starter }: { starter: Starter }) {
  if (!starter.error) return null;
  if (starter.problem === 'entitlement') return <AskParent what="more practice today" />;
  return (
    <Card
      tone={starter.problem === 'no-questions' ? 'warning' : 'danger'}
      className="flex flex-col gap-2"
      role="status"
    >
      <p className="font-extrabold">
        {starter.problem === 'no-questions'
          ? 'Nothing to practice here yet'
          : 'We couldn’t start that'}
      </p>
      <p className="text-sm text-ink-secondary">{friendlyError(starter.error)}</p>
      {starter.problem === 'no-questions' ? (
        <p className="text-sm text-ink-secondary">Try another topic or a mixed set instead.</p>
      ) : null}
      <Button variant="secondary" size="sm" className="self-start" onClick={starter.reset}>
        OK
      </Button>
    </Card>
  );
}

/** Starters passed in from other screens (chapter page "Practice", lesson end…). Never auto-start. */
function ParamStarter({ starter, count }: { starter: Starter; count: number }) {
  const params = useSearchParams();
  const topicId = params.get('topicId');
  const chapterId = params.get('chapterId');
  const assessment = params.get('chapterAssessment');
  const title = params.get('topicTitle') ?? params.get('title');
  let input: CreatePracticeSessionInput | null = null;
  let heading = '';
  if (topicId) {
    input = { mode: 'TOPIC', topicId, questionCount: count };
    heading = title ? `Practice ${title}` : 'Practice this topic';
  } else if (assessment) {
    input = { mode: 'CHAPTER_ASSESSMENT', chapterId: assessment, questionCount: count };
    heading = title ? `Chapter test: ${title}` : 'Chapter test';
  } else if (chapterId) {
    input = { mode: 'CHAPTER', chapterId, questionCount: count };
    heading = title ? `Practice ${title}` : 'Practice this chapter';
  }
  if (!input) return null;
  const go = input;
  return (
    <Card tone="primary" className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-surface">
          <Target className="size-6 text-primary" aria-hidden />
        </span>
        <div>
          <p className="text-lg font-extrabold">{heading}</p>
          <p className="text-sm text-ink-secondary">
            {go.questionCount >= PRACTICE_MAX_QUESTIONS
              ? 'All questions'
              : `${go.questionCount} questions`}{' '}
            · take your time
          </p>
        </div>
      </div>
      <Button
        size="lg"
        iconRight={ArrowRight}
        loading={starter.isPending && starter.variables?.mode === go.mode}
        disabled={starter.isPending}
        onClick={() => starter.start(go)}
      >
        Start
      </Button>
    </Card>
  );
}

function DailyChallengeCard({ starter, highlight }: { starter: Starter; highlight: boolean }) {
  const daily = useDailyChallenge();
  return (
    <Card className={cn('flex flex-col gap-3', highlight && 'ring-2 ring-primary')}>
      <div className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-warning-soft">
          <CalendarCheck className="size-6 text-warning-ink" aria-hidden />
        </span>
        <div>
          <h2 className="text-lg font-extrabold">Daily challenge</h2>
          <p className="text-sm text-muted">A fresh set of questions every day.</p>
        </div>
      </div>
      {daily.isPending ? (
        <Skeleton className="h-11 w-40" />
      ) : daily.isError ? (
        <p className="text-sm text-muted">{friendlyError(daily.error)}</p>
      ) : daily.data.completed ? (
        <div className="flex flex-col gap-1">
          <Badge tone="success" className="self-start">
            Done for today
          </Badge>
          <p className="font-bold">
            {daily.data.correct ?? 0} of {daily.data.questionCount} correct. Come back tomorrow for
            a new one!
          </p>
        </div>
      ) : daily.data.sessionId ? (
        <ButtonLink
          href={`/student/practice/${daily.data.sessionId}`}
          iconRight={ArrowRight}
          className="self-start"
        >
          Continue challenge
        </ButtonLink>
      ) : (
        <Button
          className="self-start"
          iconRight={ArrowRight}
          loading={starter.isPending && starter.variables?.mode === 'DAILY_CHALLENGE'}
          disabled={starter.isPending}
          onClick={() =>
            starter.start({
              mode: 'DAILY_CHALLENGE',
              questionCount: daily.data.questionCount || 10,
            })
          }
        >
          Start · {daily.data.questionCount} questions
        </Button>
      )}
    </Card>
  );
}

function DailyHighlight({ starter }: { starter: Starter }) {
  const params = useSearchParams();
  return <DailyChallengeCard starter={starter} highlight={params.get('start') === 'daily'} />;
}

const QUICK: { mode: PracticeMode; title: string; body: string; icon: LucideIcon; tone: string }[] =
  [
    {
      mode: 'WEAK_TOPICS',
      title: 'Weak topics',
      body: 'Practice the skills where you lose the most points.',
      icon: Dumbbell,
      tone: 'bg-danger-soft text-danger-ink',
    },
    {
      mode: 'MIXED',
      title: 'Mixed practice',
      body: 'A bit of everything from your subjects.',
      icon: Shuffle,
      tone: 'bg-info-soft text-info-ink',
    },
    {
      mode: 'DIFFICULT',
      title: 'Challenge mode',
      body: 'Tricky questions for when you feel brave.',
      icon: Flame,
      tone: 'bg-grape-soft text-grape',
    },
  ];

function QuickStarts({ starter, count }: { starter: Starter; count: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {QUICK.map((q) => (
        <Card key={q.mode} className="flex flex-col gap-3">
          <span className={cn('flex size-11 items-center justify-center rounded-2xl', q.tone)}>
            <q.icon className="size-5" aria-hidden />
          </span>
          <div className="flex-1">
            <h3 className="font-extrabold">{q.title}</h3>
            <p className="text-sm text-muted">{q.body}</p>
          </div>
          <Button
            variant="secondary"
            className="self-start"
            loading={starter.isPending && starter.variables?.mode === q.mode}
            disabled={starter.isPending}
            onClick={() => starter.start({ mode: q.mode, questionCount: count })}
          >
            Start
          </Button>
        </Card>
      ))}
    </div>
  );
}

function Picker({ starter, count }: { starter: Starter; count: number }) {
  const subjects = useSubjects();
  const [subjectId, setSubjectId] = useState('');
  const [chapterId, setChapterId] = useState('');
  const [topicId, setTopicId] = useState('');
  const chapters = useChapters(subjectId);
  const chapter = useChapter(chapterId);

  const input: CreatePracticeSessionInput | null = topicId
    ? { mode: 'TOPIC', topicId, questionCount: count }
    : chapterId
      ? { mode: 'CHAPTER', chapterId, questionCount: count }
      : subjectId
        ? { mode: 'SUBJECT', subjectId, questionCount: count }
        : null;

  return (
    <Card className="flex flex-col gap-4">
      <QueryView query={subjects} loadingLabel="Loading subjects…">
        {(list) => (
          <div className="grid gap-4 md:grid-cols-3">
            <Select
              label="Subject"
              placeholder="Choose a subject"
              value={subjectId}
              onChange={(e) => {
                setSubjectId(e.target.value);
                setChapterId('');
                setTopicId('');
              }}
              options={list.map((s) => ({ value: s.subject.id, label: s.subject.name }))}
            />
            <Select
              label="Chapter (optional)"
              placeholder={
                subjectId
                  ? chapters.isPending
                    ? 'Loading…'
                    : 'Whole subject'
                  : 'Pick a subject first'
              }
              disabled={!subjectId || chapters.isPending}
              value={chapterId}
              onChange={(e) => {
                setChapterId(e.target.value);
                setTopicId('');
              }}
              options={(chapters.data ?? []).map((c) => ({
                value: c.id,
                label: c.title,
                disabled: c.questionsAvailable === 0,
              }))}
            />
            <Select
              label="Topic (optional)"
              placeholder={
                chapterId
                  ? chapter.isPending
                    ? 'Loading…'
                    : 'Whole chapter'
                  : 'Pick a chapter first'
              }
              disabled={!chapterId || chapter.isPending}
              value={topicId}
              onChange={(e) => setTopicId(e.target.value)}
              options={(chapter.data?.topics ?? []).map((t) => ({
                value: t.id,
                label: t.title,
                disabled: t.questionsAvailable === 0,
              }))}
            />
          </div>
        )}
      </QueryView>
      <Button
        className="self-start"
        iconRight={ArrowRight}
        disabled={!input || starter.isPending}
        loading={starter.isPending && !!input && starter.variables?.mode === input.mode}
        onClick={() => input && starter.start(input)}
      >
        Start practice
      </Button>
    </Card>
  );
}

function HistoryList() {
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const history = usePracticeHistory(page, pageSize);
  return (
    <section className="flex flex-col gap-4" aria-labelledby="history-title">
      <SectionHeader
        title={
          <span id="history-title" className="flex items-center gap-2">
            <History className="size-5 text-muted" aria-hidden /> Your practice
          </span>
        }
      />
      <QueryView query={history} loadingLabel="Loading your practice…">
        {(data) =>
          data.items.length === 0 ? (
            <Card tone="muted">
              <p className="text-muted">No practice yet. Pick something above to get started.</p>
            </Card>
          ) : (
            <div className="flex flex-col gap-3">
              <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-card border border-border bg-surface">
                {data.items.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/student/practice/${s.id}`}
                      className="flex min-h-16 items-center gap-3 px-4 py-3 hover:bg-surface-muted"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold">{s.title}</p>
                        <p className="text-sm text-muted">
                          {PRACTICE_MODE_LABEL[s.mode] ?? s.mode} · {shortDate(s.startedAt)}
                        </p>
                      </div>
                      {s.status === 'ACTIVE' ? (
                        <Badge tone="primary">Continue</Badge>
                      ) : (
                        <span className="text-sm font-bold">
                          {s.correct}/{s.total}
                        </span>
                      )}
                      <ChevronRight className="size-5 text-muted" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={ChevronLeft}
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Newer
                </Button>
                <span className="text-sm text-muted">Page {page}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  iconRight={ChevronRight}
                  disabled={page * pageSize >= data.total}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Older
                </Button>
              </div>
            </div>
          )
        }
      </QueryView>
    </section>
  );
}

export function PracticeHub() {
  const starter = useStartPractice();
  const { student } = useStudent();
  const level = student?.practiceLevel ? PRACTICE_LEVEL_INFO[student.practiceLevel] : null;
  const [count, setCount] = useState<Count>('50');
  const n = countOf(count);
  return (
    <Page>
      <PageHeader
        eyebrow="Practice"
        title="Practice"
        subtitle="Choose a focus and a question count."
        actions={
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-muted">Questions</span>
            <Segmented
              label="Number of questions"
              options={COUNT_OPTIONS}
              value={count}
              onChange={setCount}
            />
          </div>
        }
      />
      <StartProblemCard starter={starter} />
      <Suspense fallback={null}>
        <ParamStarter starter={starter} count={n} />
      </Suspense>
      <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
        <Suspense fallback={<DailyChallengeCard starter={starter} highlight={false} />}>
          <DailyHighlight starter={starter} />
        </Suspense>
        <Card tone="primary" className="flex items-center gap-4">
          <Zap className="size-10 shrink-0 text-primary" aria-hidden />
          <p className="text-ink-secondary">
            Every question you answer earns XP and helps us find what to practice next. Hints are
            always fine to use.
            {level ? (
              <span className="mt-1 block text-sm text-muted">
                Your practice level: <b>{level.label}</b>, set by your parent.
              </span>
            ) : null}
          </p>
        </Card>
      </div>
      <section className="flex flex-col gap-4">
        <SectionHeader title="Quick start" />
        <QuickStarts starter={starter} count={n} />
      </section>
      <section className="flex flex-col gap-4">
        <SectionHeader title="Choose a subject, chapter or topic" />
        <Picker starter={starter} count={n} />
      </section>
      <HistoryList />
    </Page>
  );
}
