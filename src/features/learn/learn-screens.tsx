'use client';

import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  ClipboardCheck,
  Clock,
  FileText,
  PlayCircle,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { LEARN_PRACTICE_QUESTIONS } from '@/shared/constants';
import type { LearnChapterDetail } from '@/shared/types';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  Page,
  PageHeader,
  ProgressBar,
  SectionHeader,
} from '@/components/ui';
import { BackLink, MasteryMeter, QueryView, SubjectIcon } from '@/features/student/components';
import { ChapterVideoButton } from './lesson-video';
import { useStartPractice } from '@/features/practice/hooks';
import { friendlyError } from '@/features/student/errors';
import { masteryLabel, percent, plural, solid, tint } from '@/features/student/format';
import { worksheetSearch } from '@/features/printables/params';
import { useRouteParam } from '@/features/student/route-params';
import { useChapter, useChapters, useSubjects } from './hooks';

// ---------------------------------------------------------------------------- Subjects
export function SubjectsScreen() {
  const query = useSubjects();
  return (
    <Page>
      <PageHeader
        eyebrow="Learn"
        title="What shall we learn today?"
        subtitle="Pick a subject to see its chapters and lessons."
      />
      <QueryView query={query} loadingLabel="Loading subjects…">
        {(subjects) =>
          subjects.length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {subjects.map((s) => {
                const frac = s.lessonProgress ?? 0;
                return (
                  <Link
                    key={s.subject.id}
                    href={`/student/learn/${s.subject.id}`}
                    className="flex flex-col gap-4 rounded-card border border-border p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-raised"
                    style={{ background: tint(s.subject.color, 0.08) }}
                  >
                    <div className="flex items-center gap-3">
                      <SubjectIcon icon={s.subject.icon} color={s.subject.color} size={52} />
                      <div className="min-w-0">
                        <h2 className="truncate text-xl font-extrabold">{s.subject.name}</h2>
                        <p className="text-sm text-muted">{plural(s.chapterCount, 'chapter')}</p>
                      </div>
                    </div>
                    {s.subject.description ? (
                      <p className="line-clamp-2 text-sm text-ink-secondary">
                        {s.subject.description}
                      </p>
                    ) : null}
                    <div className="flex flex-col gap-1.5">
                      <ProgressBar
                        value={frac}
                        label={`${s.subject.name}: lessons completed`}
                        color="bg-primary"
                      />
                      <div className="flex justify-between text-xs font-bold text-muted">
                        <span>
                          {s.lessonsCompleted}/{s.lessonsTotal} lessons
                        </span>
                        <span>
                          {s.lessonProgress === null
                            ? 'Not started'
                            : `${percent(s.lessonProgress)} done`}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState
              icon={BookOpen}
              title="No subjects yet"
              message="Your sections will appear here as soon as lessons are ready."
            />
          )
        }
      </QueryView>
    </Page>
  );
}

// ---------------------------------------------------------------------------- Chapters of a subject
export function SubjectChaptersScreen() {
  const subjectId = useRouteParam('subjectId');
  const subjects = useSubjects();
  const query = useChapters(subjectId);
  const subject = subjects.data?.find((s) => s.subject.id === subjectId)?.subject;
  return (
    <Page>
      <BackLink href="/student/learn">All subjects</BackLink>
      <header className="flex items-center gap-4">
        {subject ? <SubjectIcon icon={subject.icon} color={subject.color} size={56} /> : null}
        <PageHeader
          eyebrow="Chapters"
          title={subject?.name ?? 'Chapters'}
          subtitle={subject?.description ?? undefined}
        />
      </header>
      <QueryView query={query} loadingLabel="Loading chapters…">
        {(chapters) =>
          chapters.length ? (
            <ol className="grid gap-4 sm:grid-cols-2">
              {[...chapters]
                .sort((a, b) => a.order - b.order)
                .map((c, i) => {
                  const done = c.lessonsTotal > 0 && c.lessonsCompleted >= c.lessonsTotal;
                  return (
                    <li key={c.id}>
                      <Link
                        href={`/student/chapter/${c.id}`}
                        className="flex h-full items-start gap-4 rounded-card border border-border bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:border-primary-border hover:shadow-raised"
                      >
                        <span
                          className="flex size-10 shrink-0 items-center justify-center rounded-full text-base font-extrabold"
                          style={{
                            background: tint(subject?.color, 0.14),
                            color: solid(subject?.color),
                          }}
                        >
                          {done ? (
                            <CheckCircle2 className="size-5" aria-label="Completed" />
                          ) : (
                            i + 1
                          )}
                        </span>
                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                          <h2 className="text-lg font-extrabold">{c.title}</h2>
                          {c.description ? (
                            <p className="line-clamp-2 text-sm text-muted">{c.description}</p>
                          ) : null}
                          <ProgressBar
                            value={c.lessonProgress ?? 0}
                            label={`${c.title}: lesson progress`}
                            size="sm"
                          />
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-muted">
                            <span>
                              {c.lessonsCompleted}/{c.lessonsTotal} lessons ·{' '}
                              {plural(c.topicCount, 'topic')}
                            </span>
                            <span>
                              {c.lessonProgress === null
                                ? 'New'
                                : `${percent(c.lessonProgress)} done`}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="mt-2 size-5 shrink-0 text-muted" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
            </ol>
          ) : (
            <EmptyState
              icon={BookOpen}
              title="No chapters yet"
              message="Domains for this section are on their way. Try the other section for now."
              action={
                <ButtonLink href="/student/learn" variant="secondary">
                  All subjects
                </ButtonLink>
              }
            />
          )
        }
      </QueryView>
    </Page>
  );
}

// ---------------------------------------------------------------------------- Chapter detail
export function ChapterScreen() {
  const chapterId = useRouteParam('chapterId');
  const query = useChapter(chapterId);
  return (
    <Page>
      <QueryView query={query} loadingLabel="Loading chapter…">
        {(c) => <ChapterDetail chapter={c} />}
      </QueryView>
    </Page>
  );
}

const LESSON_STATUS = {
  COMPLETED: { label: 'Done', tone: 'success', Icon: CheckCircle2 },
  IN_PROGRESS: { label: 'In progress', tone: 'warning', Icon: PlayCircle },
  NOT_STARTED: { label: 'New', tone: 'neutral', Icon: CircleDashed },
} as const;

function ChapterDetail({ chapter: c }: { chapter: LearnChapterDetail }) {
  const nextLesson = c.lessons.find((l) => l.status !== 'COMPLETED');
  const canPractice = c.topics.some((t) => t.questionsAvailable > 0);
  // Starts a chapter practice session straight away (same as the practice page's chapter card).
  const practice = useStartPractice();
  return (
    <>
      <BackLink href={`/student/learn/${c.subject.id}`}>{c.subject.name}</BackLink>
      <div
        className="flex flex-col gap-4 rounded-card p-6"
        style={{ background: tint(c.subject.color, 0.1) }}
      >
        <div className="flex items-center gap-4">
          <SubjectIcon icon={c.subject.icon} color={c.subject.color} size={56} />
          <div className="min-w-0">
            <p
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: solid(c.subject.color) }}
            >
              {c.subject.name}
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{c.title}</h1>
          </div>
        </div>
        {c.description ? <p className="text-ink-secondary">{c.description}</p> : null}
        <div className="flex flex-wrap gap-2">
          {c.video ? (
            <ChapterVideoButton
              video={c.video}
              title={c.title}
              start={
                nextLesson
                  ? {
                      href: `/student/lesson/${nextLesson.id}`,
                      label:
                        nextLesson.status === 'IN_PROGRESS' ? 'Continue lesson' : 'Start learning',
                    }
                  : null
              }
            />
          ) : null}
          {nextLesson ? (
            <ButtonLink href={`/student/lesson/${nextLesson.id}`} icon={PlayCircle}>
              {nextLesson.status === 'IN_PROGRESS' ? 'Continue lesson' : 'Start learning'}
            </ButtonLink>
          ) : null}
          {canPractice ? (
            <Button
              variant="secondary"
              icon={Zap}
              loading={practice.isPending}
              disabled={practice.isPending}
              onClick={() =>
                practice.start({
                  mode: 'CHAPTER',
                  chapterId: c.id,
                  questionCount: LEARN_PRACTICE_QUESTIONS,
                })
              }
            >
              Practice whole chapter
            </Button>
          ) : null}
          {canPractice ? (
            <ButtonLink
              href={`/student/print/worksheet${worksheetSearch({ chapterId: c.id })}`}
              variant="ghost"
              icon={FileText}
            >
              Worksheet
            </ButtonLink>
          ) : null}
        </div>
        {practice.error ? (
          <p role="alert" className="text-sm font-semibold text-danger-ink">
            {practice.problem === 'no-questions'
              ? `There are no practice questions for this ${practice.variables?.mode === 'TOPIC' ? 'topic' : 'chapter'} yet.`
              : friendlyError(practice.error)}
          </p>
        ) : null}
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <section className="flex min-w-0 flex-col gap-3">
          <SectionHeader title="Lessons" />
          {c.lessons.length ? (
            <ol className="flex flex-col gap-3">
              {c.lessons.map((l, i) => {
                const st = LESSON_STATUS[l.status];
                return (
                  <li key={l.id}>
                    <Link
                      href={`/student/lesson/${l.id}`}
                      className="flex items-center gap-4 rounded-card border border-border bg-surface p-4 shadow-card transition hover:border-primary-border hover:shadow-raised"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-muted text-sm font-extrabold text-ink-secondary">
                        {i + 1}
                      </span>
                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <p className="font-extrabold">{l.title}</p>
                        {l.summary ? (
                          <p className="line-clamp-1 text-sm text-muted">{l.summary}</p>
                        ) : null}
                        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-muted">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="size-3.5" aria-hidden /> {l.estimatedMinutes} min
                          </span>
                          <span>
                            · {l.sectionsCompleted}/{l.sectionsTotal} parts
                          </span>
                        </div>
                      </div>
                      <Badge tone={st.tone} icon={st.Icon}>
                        {st.label}
                      </Badge>
                    </Link>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">
              Lessons for this chapter are coming soon. You can still practice the skills.
            </p>
          )}
        </section>

        <aside className="flex min-w-0 flex-col gap-8">
          <section className="flex flex-col gap-3">
            <SectionHeader title="Topics" />
            {c.topics.length ? (
              <ul className="flex flex-col gap-2">
                {c.topics.map((t) => (
                  <li key={t.id}>
                    <Card className="flex flex-col gap-2 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-bold">{t.title}</p>
                          <p className="text-xs text-muted">
                            {t.attempted > 0
                              ? `${masteryLabel(t.mastery)} · ${plural(t.attempted, 'question')} tried`
                              : 'Not practiced yet'}
                          </p>
                        </div>
                        {t.questionsAvailable > 0 ? (
                          <div className="flex shrink-0 flex-col items-end gap-1">
                            <Button
                              variant="secondary"
                              size="sm"
                              icon={Zap}
                              loading={
                                practice.isPending &&
                                practice.variables?.mode === 'TOPIC' &&
                                practice.variables.topicId === t.id
                              }
                              disabled={practice.isPending}
                              onClick={() =>
                                practice.start({
                                  mode: 'TOPIC',
                                  topicId: t.id,
                                  questionCount: LEARN_PRACTICE_QUESTIONS,
                                })
                              }
                            >
                              Practice
                            </Button>
                            <ButtonLink
                              href={`/student/print/worksheet${worksheetSearch({ topicId: t.id, from: c.id })}`}
                              variant="ghost"
                              size="sm"
                              icon={FileText}
                              aria-label={`Worksheet: ${t.title}`}
                            >
                              Worksheet
                            </ButtonLink>
                          </div>
                        ) : (
                          <Badge>Soon</Badge>
                        )}
                      </div>
                      <MasteryMeter value={t.mastery} label={`${t.title} mastery`} />
                    </Card>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">No topics yet.</p>
            )}
          </section>

          <section className="flex flex-col gap-3">
            <SectionHeader title="Chapter test" />
            <Card tone="primary" className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-surface">
                  <ClipboardCheck className="size-5 text-primary" aria-hidden />
                </span>
                <div>
                  <p className="font-extrabold">Check what you know</p>
                  <p className="text-sm text-ink-secondary">
                    {c.assessment.attempts > 0
                      ? `Best score ${c.assessment.bestScorePercent === null ? '–' : `${Math.round(c.assessment.bestScorePercent)}%`} · ${plural(c.assessment.attempts, 'try', 'tries')}`
                      : 'A short test on the whole chapter.'}
                  </p>
                </div>
              </div>
              {canPractice ? (
                <ButtonLink
                  href={`/student/practice?chapterAssessment=${c.id}`}
                  size="sm"
                  className="self-start"
                >
                  {c.assessment.attempts > 0 ? 'Try again' : 'Take the test'}
                </ButtonLink>
              ) : (
                <p className="text-sm text-muted">Questions for this test are on their way.</p>
              )}
            </Card>
          </section>
        </aside>
      </div>
    </>
  );
}
