'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Check, MailCheck, RotateCcw, UserPlus } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { ASSESSMENT, FREE_TIER } from '@/shared/constants';
import type {
  AssessmentBand,
  AssessmentOptionsDto,
  AssessmentResultDto,
  AssessmentTopicResult,
} from '@/shared/types';
import { assessmentStartSchema, type QuestionResponse } from '@/shared/validation';
import {
  Banner,
  Button,
  ButtonLink,
  Card,
  Checkbox,
  ChipGroup,
  ConfirmDialog,
  ErrorState,
  LoadingState,
  ProgressBar,
  ProgressRing,
  PhoneField,
  Segmented,
  Select,
  TextField,
  type PhoneValue,
} from '@/components/ui';
import { QuestionView } from '@/features/questions/question-view';
import { YouTubeIcon } from '@/components/marketing/youtube-icon';
import { assessmentRegisterPath } from '@/shared/assessment-handoff';
import { api, ApiError, errorMessage, fieldErrors } from '@/lib/api';
import { brand } from '@/lib/config';
import { SAT_SCORE } from '@/shared/sat';
import {
  clearSaved,
  defaultSubject,
  diagnosticEstimate,
  durationLabel,
  isAnswered,
  loadSaved,
  MIXED_LABEL,
  onlyGrade,
  save,
  sessionStore,
  subjectChoices,
  type SavedAssessment,
} from './flow';
import { handoffFromResult, localStore, saveHandoff } from './handoff';
import { TestimonialQuotes } from '@/components/marketing/testimonials';
import { usePhoneCountry, usePublicTestimonials } from '@/features/public/hooks';
import { checkPhone, PHONE_MESSAGES } from '@/shared/phone';

type Stage =
  | { kind: 'form' }
  | { kind: 'used'; email: string }
  | { kind: 'quiz'; saved: SavedAssessment }
  | { kind: 'result'; result: AssessmentResultDto; email: string };

const FREE_PLAN = `${FREE_TIER.practiceQuestionsPerDay} practice questions a day and ${FREE_TIER.mockExamsPerMonth} timed mock test a month`;

/** The free SAT diagnostic: details form → questions → results. */
export function AssessmentFlow() {
  const options = useQuery({
    queryKey: ['public', 'assessment-options'],
    queryFn: () => api.assessment.options(),
    staleTime: 10 * 60_000,
  });
  const [stage, setStage] = useState<Stage>({ kind: 'form' });

  // Pick up an assessment in progress after a refresh (the email can only start one).
  useEffect(() => {
    const saved = loadSaved(sessionStore());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage exists only in the browser
    if (saved) setStage({ kind: 'quiz', saved });
  }, []);

  const top = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  if (stage.kind === 'used')
    return <AlreadyUsed email={stage.email} onBack={() => setStage({ kind: 'form' })} />;
  if (stage.kind === 'quiz')
    return (
      <Quiz
        saved={stage.saved}
        onDone={(result) => {
          clearSaved(sessionStore());
          setStage({ kind: 'result', result, email: stage.saved.email });
          top();
        }}
      />
    );
  if (stage.kind === 'result') return <Results result={stage.result} email={stage.email} />;

  if (options.isPending) return <LoadingState label="Loading the Quick Assessment" />;
  if (options.isError)
    return <ErrorState error={options.error} onRetry={() => options.refetch()} />;
  return (
    <DetailsForm
      options={options.data}
      onStarted={(saved) => {
        save(sessionStore(), saved);
        setStage({ kind: 'quiz', saved });
        top();
      }}
      onUsed={(email) => {
        setStage({ kind: 'used', email });
        top();
      }}
    />
  );
}

// -------------------------------------------------------------------------------- the form

function DetailsForm({
  options,
  onStarted,
  onUsed,
}: {
  options: AssessmentOptionsDto;
  onStarted: (saved: SavedAssessment) => void;
  onUsed: (email: string) => void;
}) {
  // With a single level (the Digital SAT) there's nothing to choose: it's picked for you.
  const single = onlyGrade(options);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState<PhoneValue>({ country: '', number: '' });
  const [grade, setGrade] = useState<number | null>(single);
  const [subject, setSubject] = useState<string | null>(() => defaultSubject(options, single));
  const [count, setCount] = useState<string>('10');
  const [optIn, setOptIn] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<string | null>(null);

  // Only shown when there is more than one level to choose from.
  const word = (options.gradeLabel || 'Level').toLowerCase();
  const subjects = subjectChoices(options, grade);
  const chosen = subjects.find((s) => s.value === subject) ?? null;
  const start = useMutation({ mutationFn: api.assessment.start });

  // The dial code defaults to the visitor's country (from their IP) until the parent picks one.
  const phoneCountry = usePhoneCountry();
  const phoneValue: PhoneValue = { ...phone, country: phone.country || phoneCountry || '' };

  const pickGrade = (level: number | null) => {
    setGrade(level);
    const next = subjectChoices(options, level);
    // Keep the section if the new level has it; default to the only one or to both.
    if (!next.some((s) => s.value === subject)) setSubject(defaultSubject(options, level));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setProblem(null);
    const checked = checkPhone(phoneValue.country, phoneValue.number);
    const parsed = assessmentStartSchema.safeParse({
      email,
      phone: checked.ok ? checked.e164 : '',
      gradeLevel: grade ?? 0,
      subject: subject ?? '',
      questionCount: Number(count),
      marketingOptIn: optIn,
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      if (!checked.ok) errs.phone = PHONE_MESSAGES[checked.problem];
      for (const i of parsed.error.issues) {
        const key = String(i.path[0]);
        errs[key] ??=
          key === 'gradeLevel'
            ? `Choose a ${word}`
            : key === 'subject'
              ? 'Choose a section'
              : i.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    start.mutate(parsed.data, {
      onSuccess: (res) =>
        onStarted({ start: res, email: parsed.data.email, answers: {}, index: 0 }),
      onError: (err) => {
        if (
          err instanceof ApiError &&
          err.status === 409 &&
          (err.details as { reason?: string } | undefined)?.reason === 'ASSESSMENT_ALREADY_TAKEN'
        )
          return onUsed(parsed.data.email);
        const fields = fieldErrors(err);
        if (Object.keys(fields).length) setErrors(fields);
        else setProblem(errorMessage(err));
      },
    });
  };

  return (
    <Card className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6 sm:p-8">
      <form onSubmit={submit} noValidate className="flex flex-col gap-6">
        <TextField
          label="Parent’s email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          hint="We’ll email the results here. One Quick Assessment per email address."
          required
        />
        <PhoneField
          label="Parent’s mobile number"
          value={phoneValue}
          onChange={setPhone}
          error={errors.phone}
          hint="So we can reach you about your student’s results."
          required
        />
        {single === null ? (
          <Select
            label={options.gradeLabel || 'Level'}
            placeholder={`Choose a ${word}`}
            value={grade ?? ''}
            onChange={(e) => pickGrade(e.target.value ? Number(e.target.value) : null)}
            options={options.grades.map((g) => ({ value: String(g.level), label: g.name }))}
            error={errors.gradeLevel}
            required
          />
        ) : errors.gradeLevel ? (
          <Banner tone="danger">{errors.gradeLevel}</Banner>
        ) : null}
        {grade ? (
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1.5 text-[13px] font-bold tracking-wide text-ink-secondary">
              Section <span className="text-danger">*</span>
            </legend>
            {subjects.length ? (
              <ChipGroup
                label="Section"
                options={subjects}
                value={subject}
                onChange={(v) => setSubject(v as string)}
              />
            ) : (
              <p className="text-sm text-muted">
                The Quick Assessment isn’t available just yet. Please check back soon.
              </p>
            )}
            {errors.subject ? (
              <p role="alert" className="text-sm font-semibold text-danger-ink">
                {errors.subject}
              </p>
            ) : null}
          </fieldset>
        ) : null}
        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-bold tracking-wide text-ink-secondary">
            Number of questions
          </span>
          <div>
            <Segmented
              label="Number of questions"
              options={ASSESSMENT.questionCounts.map((n) => ({
                value: String(n),
                label: `${n} questions`,
              }))}
              value={count}
              onChange={setCount}
            />
          </div>
          <p className="text-sm text-muted">
            {chosen && chosen.available < Number(count)
              ? `We have ${chosen.available} questions for this choice so far, so your student will get ${chosen.available}.`
              : `Takes ${durationLabel(Number(count))}. Untimed, so your student can focus on each question.`}
          </p>
        </div>
        <Checkbox
          checked={optIn}
          onChange={setOptIn}
          label="Also send me occasional SAT prep tips and offers. Unsubscribe any time."
        />
        {problem ? <Banner tone="danger">{problem}</Banner> : null}
        <div className="flex flex-col gap-3">
          <Button
            type="submit"
            size="lg"
            iconRight={ArrowRight}
            loading={start.isPending}
            fullWidth
          >
            Start the Quick Assessment
          </Button>
          <p className="text-center text-xs text-muted">
            We use your email and mobile number to send the results and follow up on them
            {optIn ? ', and your email for the tips you asked for' : ''}. See our{' '}
            <Link href="/privacy" className="font-semibold text-primary underline">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </form>
    </Card>
  );
}

// ------------------------------------------------------------------------- already used

function AlreadyUsed({ email, onBack }: { email: string; onBack: () => void }) {
  return (
    <Card className="mx-auto flex w-full max-w-2xl flex-col gap-5 p-6 sm:p-8">
      <div className="flex size-12 items-center justify-center rounded-full bg-primary-soft">
        <UserPlus className="size-6 text-primary" aria-hidden />
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-extrabold">This email has already been used</h2>
        <p className="text-ink-secondary">
          The Quick Assessment can be taken once per email address, and{' '}
          <span className="font-semibold text-ink">{email}</span> has already been used for it.
        </p>
        <p className="text-ink-secondary">
          To keep practicing, log in or create an account.{' '}
          <span className="font-semibold text-ink">Registering is free</span> and includes{' '}
          {FREE_PLAN}, with an explanation after every answer.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/register/parent" size="lg" iconRight={ArrowRight}>
          Create a free account
        </ButtonLink>
        <ButtonLink href="/login" size="lg" variant="secondary">
          Log in
        </ButtonLink>
      </div>
      <button
        type="button"
        onClick={onBack}
        className="self-start text-sm font-semibold text-primary underline cursor-pointer"
      >
        Use a different email address
      </button>
    </Card>
  );
}

// ------------------------------------------------------------------------------- questions

function Quiz({
  saved,
  onDone,
}: {
  saved: SavedAssessment;
  onDone: (result: AssessmentResultDto) => void;
}) {
  const { start } = saved;
  const total = start.questions.length;
  const [index, setIndex] = useState(Math.min(saved.index, total - 1));
  const [answers, setAnswers] = useState<Record<string, QuestionResponse | null>>(saved.answers);
  const [confirm, setConfirm] = useState(false);
  const submit = useMutation({
    mutationFn: () =>
      api.assessment.submit(start.assessmentId, {
        token: start.token,
        answers: start.questions.map((q) => ({
          questionId: q.questionId,
          response: isAnswered(answers[q.questionId]) ? answers[q.questionId]! : null,
        })),
      }),
    onSuccess: onDone,
  });

  useEffect(() => {
    save(sessionStore(), { ...saved, answers, index });
  }, [saved, answers, index]);

  const q = start.questions[index]!;
  const answered = start.questions.filter((x) => isAnswered(answers[x.questionId])).length;
  const unanswered = total - answered;
  const last = index === total - 1;
  const finish = () => (unanswered ? setConfirm(true) : submit.mutate());

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm font-semibold text-ink-secondary">
          <span>
            {start.gradeName} · {start.subjectName ?? MIXED_LABEL}
          </span>
          <span>
            {answered} of {total} answered
          </span>
        </div>
        <ProgressBar value={(index + 1) / total} label={`Question ${index + 1} of ${total}`} />
      </div>
      <Card className="flex flex-col gap-6 p-5 sm:p-7">
        <QuestionView
          key={q.questionId}
          question={q}
          response={answers[q.questionId] ?? null}
          onChange={(r) => setAnswers((a) => ({ ...a, [q.questionId]: r }))}
          label={`Question ${index + 1} of ${total}`}
          showMeta={false}
          disabled={submit.isPending}
        />
      </Card>
      {submit.isError ? (
        <Banner tone="danger" title="We couldn’t check the answers">
          {errorMessage(submit.error)} Your answers are kept on this device; try again.
        </Banner>
      ) : null}
      <div className="flex items-center justify-between gap-3">
        <Button
          variant="secondary"
          icon={ArrowLeft}
          onClick={() => setIndex((i) => i - 1)}
          disabled={index === 0 || submit.isPending}
        >
          Back
        </Button>
        {last ? (
          <Button icon={Check} onClick={finish} loading={submit.isPending}>
            See results
          </Button>
        ) : (
          <Button iconRight={ArrowRight} onClick={() => setIndex((i) => i + 1)}>
            {isAnswered(answers[q.questionId]) ? 'Next' : 'Skip'}
          </Button>
        )}
      </div>
      <ConfirmDialog
        open={confirm}
        onCancel={() => setConfirm(false)}
        title="Finish now?"
        message={`${unanswered} ${unanswered === 1 ? 'question is' : 'questions are'} not answered yet. Unanswered questions count as wrong.`}
        confirmLabel="See results"
        onConfirm={() => {
          setConfirm(false);
          submit.mutate();
        }}
      />
    </div>
  );
}

// --------------------------------------------------------------------------------- results

const BAND: Record<AssessmentBand, { title: string; color: string }> = {
  strong: { title: 'A strong start', color: 'var(--color-success)' },
  developing: { title: 'A good base to build on', color: 'var(--color-primary)' },
  needs_practice: { title: 'Plenty of room to grow', color: 'var(--color-warning)' },
};

function TopicList({ title, items }: { title: string; items: AssessmentTopicResult[] }) {
  if (!items.length) return null;
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-bold">{title}</h3>
      <ul className="flex flex-col gap-1.5">
        {items.map((t) => (
          <li key={`${t.subjectName}-${t.title}`} className="flex justify-between gap-3 text-sm">
            <span>
              {t.title}
              <span className="text-muted"> · {t.subjectName}</span>
            </span>
            <span className="shrink-0 font-semibold text-ink-secondary">
              {t.correct} of {t.total}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Results({ result, email }: { result: AssessmentResultDto; email: string }) {
  const band = BAND[result.band];
  const testimonials = usePublicTestimonials();
  const estimate = diagnosticEstimate(result);
  // Carry the level, section and skills worth practicing into the new account (this browser only).
  useEffect(() => saveHandoff(localStore(), handoffFromResult(result)), [result]);
  const register = assessmentRegisterPath({
    gradeLevel: result.gradeLevel,
    subjectCode: result.subjectCode,
  });
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <Card className="flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <ProgressRing
            value={result.scorePercent / 100}
            size={104}
            stroke={10}
            color={band.color}
            label={`${result.correct} of ${result.total} correct`}
          >
            <span className="text-2xl font-extrabold">
              {result.correct}/{result.total}
            </span>
          </ProgressRing>
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-3xl font-extrabold">{band.title}</h2>
            <p className="text-ink-secondary">
              {result.correct} of {result.total} correct ({result.scorePercent}%) on the{' '}
              {result.subjectName ?? 'two-section'} Quick Assessment.
            </p>
            <p className="text-sm text-muted">
              {result.total} questions give a quick picture, not a final verdict.
            </p>
          </div>
        </div>
        {estimate ? (
          <div className="flex flex-col gap-2 rounded-card bg-night p-6 text-white">
            <h3 className="text-xs font-bold tracking-[0.18em] text-accent uppercase">
              Estimated {estimate.sectionName} score
            </h3>
            <p className="font-display text-5xl font-extrabold tracking-tight tabular-nums">
              {estimate.estimate.low}–{estimate.estimate.high}
            </p>
            <p className="text-white/80">
              About {estimate.estimate.score} on the {SAT_SCORE.sectionMin}–{SAT_SCORE.sectionMax}{' '}
              section scale.
            </p>
            <p className="text-sm text-white/65">
              This is an estimate, not an official SAT score. It’s based on {result.total} of our
              own practice questions, so treat it as a rough starting point; a full-length mock test
              gives a much clearer picture.
            </p>
          </div>
        ) : null}
        {result.subjects.length > 1 ? (
          <div className="flex flex-col gap-3">
            {result.subjects.map((s) => (
              <div key={s.code} className="flex flex-col gap-1">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">{s.name}</span>
                  <span className="text-ink-secondary">
                    {s.correct} of {s.total}
                  </span>
                </div>
                <ProgressBar value={s.total ? s.correct / s.total : 0} label={s.name} size="sm" />
              </div>
            ))}
          </div>
        ) : null}
        <div className="grid gap-5 sm:grid-cols-2">
          <TopicList title="Went well" items={result.strengths} />
          <TopicList title="Worth practicing" items={result.focus} />
        </div>
        <p className="flex items-center gap-2 text-sm text-ink-secondary">
          <MailCheck className="size-4 shrink-0 text-primary" aria-hidden />
          We’ve also emailed these results to {email}.
        </p>
      </Card>

      <Card tone="primary" className="flex flex-col gap-4 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-extrabold">Keep practicing, for free</h2>
        <p className="text-ink-secondary">
          A free parent account gives your student {FREE_PLAN}, with skill lessons and a
          step-by-step explanation after every answer. No ads.
        </p>
        {result.focus.length ? (
          <p className="text-ink-secondary">
            Sign up on this device and your dashboard will show which skills to start with.
          </p>
        ) : null}
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={register} size="lg" iconRight={ArrowRight}>
            Create a free account
          </ButtonLink>
          <ButtonLink href="/login" size="lg" variant="secondary">
            Log in
          </ButtonLink>
        </div>
      </Card>

      <TestimonialQuotes items={testimonials} />

      {brand.youtubeUrl ? (
        <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
          <YouTubeIcon width={56} className="shrink-0" />
          <div className="flex flex-1 flex-col gap-1">
            <h2 className="font-display text-xl font-extrabold">Follow us on YouTube</h2>
            <p className="text-ink-secondary">
              Short videos on SAT skills: the idea, a worked example and a question to try.
            </p>
          </div>
          <ButtonLink
            href={brand.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            variant="secondary"
            className="shrink-0"
          >
            Watch on YouTube
          </ButtonLink>
        </Card>
      ) : null}

      <section className="flex flex-col gap-4" aria-labelledby="review-heading">
        <h2
          id="review-heading"
          className="flex items-center gap-2 font-display text-2xl font-extrabold"
        >
          <RotateCcw className="size-5 text-primary" aria-hidden />
          Go through the answers
        </h2>
        {result.review.map((r, i) => (
          <Card key={r.question.questionId} className="flex flex-col gap-4 p-5 sm:p-7">
            <QuestionView
              question={r.question}
              response={r.response}
              reveal={r.reveal}
              disabled
              label={`Question ${i + 1} of ${result.total}${r.response ? '' : ' · not answered'}`}
              showMeta={false}
            />
          </Card>
        ))}
      </section>
    </div>
  );
}
