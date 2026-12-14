import type { ExamResultDetail } from '@/shared/types';
import { SAT_SECTIONS, satScoreEstimate, type SectionEstimate } from '@/shared/sat';

/** Fewer questions than this in a section gives too noisy an estimate to show. */
const MIN_QUESTIONS = 10;

/** Per-subject correct/total by SAT section, from a result's subject breakdown (1 mark each). */
export function satSectionsOf(subjects: ExamResultDetail['subjects']) {
  const out: Record<string, { correct: number; total: number }> = {};
  for (const code of ['RW', 'MATH'] as const) {
    const s = subjects.find(
      (x) => x.name === SAT_SECTIONS[code].name || x.name === SAT_SECTIONS[code].shortName,
    );
    if (s && s.maxScore >= MIN_QUESTIONS)
      out[SAT_SECTIONS[code].subjectCode] = { correct: s.score, total: s.maxScore };
  }
  return out;
}

/** Estimated SAT score range for a finished mock test; nothing for tests outside the SAT. */
export function SatEstimate({ result }: { result: ExamResultDetail }) {
  const est = satScoreEstimate(satSectionsOf(result.subjects));
  if (!est.rw && !est.math) return null;
  const headline = est.total ?? est.rw ?? est.math!;
  const scale = est.total ? '400–1600' : '200–800';
  return (
    <section
      aria-labelledby="sat-estimate-title"
      className="relative overflow-hidden rounded-[1.5rem] bg-night p-6 text-white sm:p-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-primary/40 blur-3xl"
      />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="sat-estimate-title"
            className="text-xs font-bold tracking-[0.18em] text-white/60 uppercase"
          >
            Estimated {est.total ? 'SAT' : 'section'} score
          </h2>
          <p className="mt-1 font-display text-6xl leading-none font-extrabold">{headline.score}</p>
          <p className="mt-2 text-sm text-white/70">
            Likely range {headline.low}–{headline.high} on the {scale} scale
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {est.rw ? <Tile label={SAT_SECTIONS.RW.shortName} e={est.rw} /> : null}
          {est.math ? <Tile label={SAT_SECTIONS.MATH.shortName} e={est.math} /> : null}
        </div>
      </div>
      <p className="relative mt-6 text-xs text-white/55">
        An estimate from your answers on our practice questions, not an official score. Real scores
        depend on the test form and its adaptive second module.
      </p>
    </section>
  );
}

function Tile({ label, e }: { label: string; e: SectionEstimate }) {
  return (
    <div className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
      <p className="text-[11px] font-bold tracking-wide text-white/55 uppercase">{label}</p>
      <p className="font-display text-3xl font-extrabold">{e.score}</p>
      <p className="text-xs text-white/60">
        {e.low}–{e.high}
      </p>
    </div>
  );
}
