/**
 * Illustrations for the homepage, drawn in HTML/CSS (no stock imagery). Every figure is labelled
 * as an example: none of the numbers are real results.
 */
import { CalendarDays, Flag, Target, TrendingUp } from 'lucide-react';
import { SAT_SECTIONS, SAT_TOTALS } from '@/shared/sat';
import { cn } from '@/lib/cn';

/** Hero: an example score report card with a question card tucked behind it. */
export function HeroScoreCard() {
  const domains = [
    { name: 'Information and Ideas', pct: 82 },
    { name: 'Craft and Structure', pct: 74 },
    { name: 'Algebra', pct: 88 },
    { name: 'Advanced Math', pct: 61 },
  ];
  return (
    <figure
      className="relative mx-auto w-full max-w-md lg:max-w-none"
      aria-label="Example score report"
    >
      {/* Question card behind */}
      <div
        aria-hidden
        className="absolute -top-8 -left-6 hidden w-64 rotate-[-6deg] rounded-2xl border border-border bg-surface p-4 shadow-raised sm:block"
      >
        <p className="text-[11px] font-bold tracking-[0.16em] text-muted uppercase">
          Math · Module 2 · Q14
        </p>
        <p className="mt-2 font-display text-[15px] leading-snug text-ink">
          If 3x − 7 = 2x + 5, what is the value of x?
        </p>
        <div className="mt-3 grid grid-cols-2 gap-1.5 text-xs font-semibold">
          {['10', '12', '−2', '−12'].map((c, i) => (
            <span
              key={c}
              className={cn(
                'rounded-lg border px-2 py-1.5',
                i === 1 ? 'border-primary bg-primary-soft text-primary' : 'border-border',
              )}
            >
              {String.fromCharCode(65 + i)}. {c}
            </span>
          ))}
        </div>
      </div>

      {/* Report card */}
      <div className="relative ml-auto overflow-hidden rounded-[1.75rem] bg-night p-6 text-white shadow-[0_30px_80px_-20px_rgb(12_20_36/0.55)] sm:w-[88%] sm:p-7">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/40 blur-3xl"
        />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] text-white/55 uppercase">
              Estimated score · Mock 3
            </p>
            <p className="mt-1 font-display text-6xl leading-none font-extrabold tracking-tight">
              1380
            </p>
            <p className="mt-2 text-sm text-white/65">Likely range 1330–1430</p>
          </div>
          <div className="flex flex-col items-end gap-2 text-right">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-ink px-2.5 py-1 text-xs font-bold text-white">
              <Target className="size-3.5" aria-hidden /> Target 1450
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-white/85">
              <CalendarDays className="size-3.5" aria-hidden /> 48 days to go
            </span>
          </div>
        </div>

        <div className="relative mt-6 grid grid-cols-2 gap-3">
          <SectionTile label="Reading & Writing" score={670} />
          <SectionTile label="Math" score={710} />
        </div>

        <ul className="relative mt-6 flex flex-col gap-3">
          {domains.map((d, i) => (
            <li key={d.name} className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-semibold text-white/75">
                <span>{d.name}</span>
                <span>{d.pct}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className={cn(
                    'animate-grow h-full origin-left rounded-full',
                    d.pct < 70 ? 'bg-accent' : 'bg-primary-border',
                  )}
                  style={{ width: `${d.pct}%`, animationDelay: `${150 + i * 120}ms` }}
                />
              </div>
            </li>
          ))}
        </ul>

        <p className="relative mt-6 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm text-white/85">
          <TrendingUp className="size-4 shrink-0 text-accent" aria-hidden />
          Next up: 3 lessons in <strong className="font-bold text-white">Advanced Math</strong>
        </p>
      </div>
      <figcaption className="mt-3 text-right text-xs text-muted">
        Example report. Estimates are ranges, not official scores.
      </figcaption>
    </figure>
  );
}

function SectionTile({ label, score }: { label: string; score: number }) {
  return (
    <div className="rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10">
      <p className="text-[11px] font-bold tracking-wide text-white/55 uppercase">{label}</p>
      <p className="mt-1 font-display text-3xl font-extrabold">{score}</p>
    </div>
  );
}

/** The four timed modules and the break, drawn to scale. */
export function ModuleTimeline() {
  const rw = SAT_SECTIONS.RW;
  const m = SAT_SECTIONS.MATH;
  const blocks = [
    {
      label: `${rw.shortName} · Module 1`,
      min: rw.minutesPerModule,
      q: rw.questionsPerModule,
      tone: 'rw',
    },
    {
      label: `${rw.shortName} · Module 2`,
      min: rw.minutesPerModule,
      q: rw.questionsPerModule,
      tone: 'rw',
    },
    { label: 'Break', min: SAT_TOTALS.breakMinutes, q: 0, tone: 'break' },
    { label: 'Math · Module 1', min: m.minutesPerModule, q: m.questionsPerModule, tone: 'math' },
    { label: 'Math · Module 2', min: m.minutesPerModule, q: m.questionsPerModule, tone: 'math' },
  ] as const;
  const total = blocks.reduce((n, b) => n + b.min, 0);
  return (
    <figure className="flex flex-col gap-4">
      <ol className="flex w-full gap-1.5" aria-label="Test day, module by module">
        {blocks.map((b) => (
          <li
            key={b.label}
            style={{ flexGrow: b.min, flexBasis: 0 }}
            className={cn(
              'flex min-w-0 flex-col justify-between gap-6 rounded-2xl p-3 sm:p-4',
              b.tone === 'rw' && 'bg-primary text-white',
              b.tone === 'math' && 'bg-accent-ink text-white',
              b.tone === 'break' && 'bg-white/10 text-white/70',
            )}
          >
            <span className="truncate text-[11px] font-bold tracking-wide uppercase sm:text-xs">
              {b.tone === 'break' ? '☕' : b.label}
            </span>
            <span className="flex flex-col">
              <span className="font-display text-2xl leading-none font-extrabold sm:text-3xl">
                {b.min}
                <span className="ml-0.5 text-sm font-medium opacity-80">m</span>
              </span>
              {b.q ? (
                <span className="mt-1 hidden text-xs opacity-80 sm:block">{b.q} questions</span>
              ) : (
                <span className="sr-only">{b.label}</span>
              )}
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="flex flex-wrap justify-between gap-2 text-sm text-white/60">
        <span>
          Reading and Writing first, then Math. On test day, module 2 adapts to how module 1 went.
        </span>
        <span>{total} minutes including the break</span>
      </figcaption>
    </figure>
  );
}

/** Mock-test screen details: question navigator with flagged and answered questions. */
export function NavigatorPreview() {
  const cells = Array.from({ length: 22 }, (_, i) => i + 1);
  const answered = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15]);
  const flagged = new Set([7, 13]);
  return (
    <figure
      className="rounded-2xl bg-night-soft p-5 ring-1 ring-white/10"
      aria-label="Example question navigator"
    >
      <div className="flex items-center justify-between text-sm">
        <span className="font-bold text-white">Math · Module 2</span>
        <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-xs font-bold text-white">
          18:42
        </span>
      </div>
      <ol className="mt-4 grid grid-cols-8 gap-1.5 sm:grid-cols-11" aria-hidden>
        {cells.map((n) => (
          <li
            key={n}
            className={cn(
              'relative flex aspect-square items-center justify-center rounded-md text-xs font-bold',
              n === 16 ? 'ring-2 ring-accent' : '',
              answered.has(n)
                ? 'bg-white text-night'
                : 'border border-dashed border-white/30 text-white/70',
            )}
          >
            {n}
            {flagged.has(n) ? (
              <Flag className="absolute -top-1.5 -right-1 size-3 fill-accent text-accent" />
            ) : null}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/60">
        <span>14 answered</span>
        <span>2 flagged for review</span>
        <span>On question 16</span>
      </figcaption>
    </figure>
  );
}

/** Parent view: weekly minutes and the score trend toward the target (example data). */
export function ParentPreview() {
  const week = [
    { d: 'M', m: 25 },
    { d: 'T', m: 40 },
    { d: 'W', m: 0 },
    { d: 'T', m: 30 },
    { d: 'F', m: 20 },
    { d: 'S', m: 55 },
    { d: 'S', m: 35 },
  ];
  const trend = [1210, 1260, 1300, 1380];
  const max = 60;
  const lo = 1150;
  const hi = 1500;
  const y = (v: number) => 100 - ((v - lo) / (hi - lo)) * 100;
  const pts = trend.map((v, i) => `${(i / (trend.length - 1)) * 100},${y(v)}`).join(' ');
  return (
    <figure className="flex flex-col gap-5 rounded-[1.75rem] border border-border bg-surface p-6 shadow-raised">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold tracking-[0.18em] text-muted uppercase">
            This week · Maya
          </p>
          <p className="font-display text-3xl font-extrabold">3 h 25 m</p>
        </div>
        <span className="rounded-full bg-success-soft px-2.5 py-1 text-xs font-bold text-success-ink">
          6-day streak
        </span>
      </div>
      <div className="flex h-24 items-end gap-2" aria-hidden>
        {week.map((w, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
            <div
              className={cn('w-full rounded-md', w.m ? 'bg-primary' : 'bg-surface-muted')}
              style={{ height: `${Math.max(6, (w.m / max) * 100)}%` }}
            />
            <span className="text-[11px] font-semibold text-muted">{w.d}</span>
          </div>
        ))}
      </div>
      <div className="rounded-2xl bg-background p-4">
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-bold">Mock scores</p>
          <p className="text-xs text-muted">Target 1450</p>
        </div>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="mt-2 h-24 w-full"
          aria-hidden
        >
          <line
            x1="0"
            x2="100"
            y1={y(1450)}
            y2={y(1450)}
            stroke="var(--color-accent)"
            strokeDasharray="3 3"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points={pts}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {trend.map((v, i) => (
            <circle
              key={i}
              cx={(i / (trend.length - 1)) * 100}
              cy={y(v)}
              r="1.8"
              fill="var(--color-primary)"
            />
          ))}
        </svg>
        <div className="mt-1 flex justify-between text-[11px] font-semibold text-muted">
          {trend.map((v, i) => (
            <span key={i}>{v}</span>
          ))}
        </div>
      </div>
      <figcaption className="text-xs text-muted">Example dashboard with made-up data.</figcaption>
    </figure>
  );
}

/** Mistake Detective preview: one wrong answer, its diagnosis, and the retest schedule. */
export function MistakeDetectivePreview() {
  const leaks = [
    { domain: 'Advanced Math', points: 40, share: 100 },
    { domain: 'Problem-Solving and Data', points: 30, share: 75 },
    { domain: 'Standard English Conventions', points: 20, share: 50 },
  ];
  return (
    <figure className="flex flex-col gap-5 rounded-[1.75rem] border border-border bg-surface p-6 shadow-raised">
      <div className="rounded-2xl border border-accent/30 bg-accent-soft p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-bold tracking-[0.18em] text-accent-ink uppercase">
            Wrong answer · 0.6 min
          </p>
          <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-bold text-accent-ink">
            Calculation slip
          </span>
        </div>
        <p className="mt-2 font-semibold">You set 29 − c = 4, forgetting to square the radius.</p>
        <p className="mt-1 text-sm text-ink-secondary">
          Fix: the right side of a circle equation is r², not r. Write r² before you solve.
        </p>
      </div>
      <div>
        <p className="text-sm font-bold">Review Lab</p>
        <ol className="mt-2 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
          {[
            { when: 'Today', what: 'Similar question', done: true },
            { when: 'Day 3', what: 'Similar question', done: false },
            { when: 'Day 7', what: 'The original', done: false },
          ].map((s) => (
            <li
              key={s.when}
              className={cn(
                'rounded-xl border px-2 py-2.5',
                s.done
                  ? 'border-success/30 bg-success-soft text-success-ink'
                  : 'border-border bg-background text-muted',
              )}
            >
              <span className="block font-bold">{s.when}</span>
              {s.what}
            </li>
          ))}
        </ol>
      </div>
      <div className="rounded-2xl bg-background p-4">
        <p className="text-sm font-bold">Where the points leak</p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {leaks.map((l) => (
            <li key={l.domain} className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-ink-secondary">{l.domain}</span>
                <span className="text-muted">{l.points} pts</span>
              </div>
              <div className="h-2 rounded-full bg-surface-muted">
                <div className="h-2 rounded-full bg-accent" style={{ width: `${l.share}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="text-xs text-muted">Example with made-up data.</figcaption>
    </figure>
  );
}
