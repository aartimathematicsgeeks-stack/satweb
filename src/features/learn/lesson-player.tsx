'use client';

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  PartyPopper,
  Target,
  Zap,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { LEARN_PRACTICE_QUESTIONS } from '@/shared/constants';
import type { LessonDetailDto } from '@/shared/types';
import { Badge, Button, ButtonLink, Card, Page, ProgressBar } from '@/components/ui';
import { LessonBlocks } from '@/features/content/lesson-blocks';
import { Confetti, XpPop, motion } from '@/features/student/celebrate';
import { BackLink, QueryView } from '@/features/student/components';
import { friendlyError } from '@/features/student/errors';
import { solid, tint } from '@/features/student/format';
import { useRouteParam } from '@/features/student/route-params';
import { useStudent } from '@/features/student/use-student';
import { cn } from '@/lib/cn';
import { knowledgeChecker, useCompleteSection, useLesson } from './hooks';
import {
  SECTION_KIND_LABEL,
  clampSectionSeconds,
  firstIncompleteIndex,
  sortedSections,
} from './lesson-flow';
import { useVisibleTimer } from './use-visible-timer';
import { useStartPractice } from '@/features/practice/hooks';

export function LessonPlayerScreen() {
  const lessonId = useRouteParam('lessonId');
  const query = useLesson(lessonId);
  return (
    <Page width="reading">
      <QueryView query={query} loadingLabel="Opening your lesson…">
        {(lesson) => <LessonPlayer key={lesson.id} lesson={lesson} />}
      </QueryView>
    </Page>
  );
}

export function LessonPlayer({ lesson }: { lesson: LessonDetailDto }) {
  const { band } = useStudent();
  const sections = useMemo(() => sortedSections(lesson.sections), [lesson.sections]);
  const completedIds = lesson.progress.completedSectionIds;
  const [index, setIndex] = useState(() => firstIncompleteIndex(sections, completedIds));
  const [finished, setFinished] = useState(false);
  const [lastXp, setLastXp] = useState(0);
  const [totalXp, setTotalXp] = useState(0);
  const [error, setError] = useState<unknown>(null);
  const complete = useCompleteSection(lesson.id);
  const practice = useStartPractice();
  const check = useMemo(() => knowledgeChecker(lesson.id), [lesson.id]);
  const section = sections[index];
  const elapsed = useVisibleTimer(`${lesson.id}:${section?.id ?? 'none'}`);
  const wasCompletedBefore = lesson.progress.status === 'COMPLETED';

  if (!sections.length || !section) {
    return (
      <>
        <BackLink href={`/student/chapter/${lesson.chapter.id}`}>{lesson.chapter.title}</BackLink>
        <Card className="flex flex-col items-center gap-3 text-center">
          <BookOpen className="size-8 text-primary" aria-hidden />
          <h1 className="text-xl font-extrabold">{lesson.title}</h1>
          <p className="text-muted">This lesson is still being written. Check back soon.</p>
        </Card>
      </>
    );
  }

  const isLast = index === sections.length - 1;
  const doneCount = sections.filter((s) => completedIds.includes(s.id)).length;

  const goNext = () => {
    setLastXp(0);
    if (isLast) setFinished(true);
    else setIndex((i) => i + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onContinue = () => {
    setError(null);
    if (completedIds.includes(section.id)) {
      goNext();
      return;
    }
    complete.mutate(
      { sectionId: section.id, timeSpentSec: clampSectionSeconds(elapsed()) },
      {
        onSuccess: (res) => {
          setTotalXp((x) => x + res.xpAwarded);
          goNext();
          setLastXp(res.xpAwarded);
        },
        onError: (e) => setError(e),
      },
    );
  };

  if (finished) {
    return (
      <div className="flex flex-col gap-6">
        <Confetti />
        <Card className={cn(motion.rise, 'flex flex-col items-center gap-4 p-8 text-center')}>
          <span
            className={cn(
              motion.pop,
              'flex size-20 items-center justify-center rounded-full bg-success-soft',
            )}
          >
            <PartyPopper className="size-10 text-success-ink" aria-hidden />
          </span>
          <h1 className="text-2xl font-extrabold sm:text-3xl">Lesson complete</h1>
          <p className="text-ink-secondary">
            You worked through <strong>{lesson.title}</strong>.
          </p>
          <XpPop xp={totalXp} />
          {lesson.objectives.length ? (
            <ul className="flex flex-col gap-1.5 text-left">
              {lesson.objectives.map((o, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {lesson.nextLessonId ? (
              <ButtonLink href={`/student/lesson/${lesson.nextLessonId}`} iconRight={ArrowRight}>
                Next lesson
              </ButtonLink>
            ) : null}
            <Button
              variant={lesson.nextLessonId ? 'secondary' : 'primary'}
              icon={Zap}
              loading={practice.isPending}
              disabled={practice.isPending}
              onClick={() =>
                practice.start({
                  mode: 'CHAPTER',
                  chapterId: lesson.chapter.id,
                  questionCount: LEARN_PRACTICE_QUESTIONS,
                })
              }
            >
              Practice this chapter
            </Button>
            <ButtonLink href={`/student/chapter/${lesson.chapter.id}`} variant="ghost">
              Back to chapter
            </ButtonLink>
          </div>
          {practice.error ? (
            <p role="alert" className="text-sm font-semibold text-danger-ink">
              {practice.problem === 'no-questions'
                ? 'There are no practice questions for this chapter yet.'
                : friendlyError(practice.error)}
            </p>
          ) : null}
        </Card>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col gap-6', band === 'young' && 'text-[17px]')}>
      <BackLink href={`/student/chapter/${lesson.chapter.id}`}>{lesson.chapter.title}</BackLink>

      <header className="flex flex-col gap-3">
        <p
          className="text-xs font-bold tracking-widest uppercase"
          style={{ color: solid(lesson.subject.color) }}
        >
          {lesson.subject.name}
        </p>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{lesson.title}</h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-4" aria-hidden /> {lesson.estimatedMinutes} min
          </span>
          {wasCompletedBefore ? (
            <Badge tone="success" icon={CheckCircle2}>
              Completed before
            </Badge>
          ) : null}
        </div>
      </header>

      {index === 0 && lesson.objectives.length ? (
        <section
          className="flex flex-col gap-2 rounded-2xl p-5"
          style={{ background: tint(lesson.subject.color, 0.1) }}
        >
          <p className="flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase">
            <Target className="size-4" aria-hidden /> In this lesson you will
          </p>
          <ul className="flex flex-col gap-1.5">
            {lesson.objectives.map((o, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Stepper */}
      <nav aria-label="Lesson parts" className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm font-bold text-muted">
          <span>
            Part {index + 1} of {sections.length}
          </span>
          <span>{doneCount} done</span>
        </div>
        <ProgressBar
          value={(index + (completedIds.includes(section.id) ? 1 : 0)) / sections.length}
          label="Lesson progress"
        />
        <ol className="flex gap-1.5">
          {sections.map((s, i) => {
            const done = completedIds.includes(s.id);
            const reachable =
              done || i <= firstIncompleteIndex(sections, completedIds) || i === index;
            return (
              <li key={s.id} className="flex-1">
                <button
                  type="button"
                  disabled={!reachable}
                  onClick={() => {
                    setLastXp(0);
                    setIndex(i);
                  }}
                  aria-current={i === index ? 'step' : undefined}
                  aria-label={`Part ${i + 1}: ${s.title}${done ? ' (done)' : ''}`}
                  title={s.title}
                  className={cn(
                    'h-2.5 w-full rounded-full transition-colors disabled:cursor-not-allowed',
                    i === index ? 'bg-primary' : done ? 'bg-success' : 'bg-surface-muted',
                    reachable && 'cursor-pointer',
                  )}
                />
              </li>
            );
          })}
        </ol>
      </nav>

      <article
        key={section.id}
        className={cn(
          motion.rise,
          'flex flex-col gap-5 rounded-card border border-border bg-surface p-5 shadow-card sm:p-7',
        )}
        aria-labelledby={`section-${section.id}`}
      >
        <div className="flex flex-col gap-1">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            {SECTION_KIND_LABEL[section.kind]}
          </p>
          <h2 id={`section-${section.id}`} className="text-xl font-extrabold">
            {section.title}
          </h2>
        </div>
        <LessonBlocks blocks={section.blocks} check={check} />
      </article>

      {lastXp > 0 ? <XpPop xp={lastXp} className="self-center" /> : null}

      {error ? (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-3 rounded-2xl bg-danger-soft p-4 text-sm"
        >
          <span className="flex-1 font-semibold text-danger-ink">{friendlyError(error)}</span>
          <Button size="sm" variant="secondary" onClick={onContinue}>
            Try again
          </Button>
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3">
        <Button
          variant="secondary"
          icon={ArrowLeft}
          disabled={index === 0}
          onClick={() => {
            setLastXp(0);
            setIndex((i) => Math.max(0, i - 1));
          }}
        >
          Previous
        </Button>
        <Button
          size="lg"
          iconRight={isLast ? CheckCircle2 : ArrowRight}
          loading={complete.isPending}
          onClick={onContinue}
        >
          {isLast ? 'Finish lesson' : 'Continue'}
        </Button>
      </div>
    </div>
  );
}
