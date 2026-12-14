import { ChevronDown } from 'lucide-react';
import { MIN_ATTEMPTS_FOR_INSIGHT } from '@/shared/constants';
import type { PerformanceEntry, StudentPerformanceReport } from '@/shared/types';
import { ProgressBar } from '@/components/ui';
import { BAND_META, describePerformance, type Band } from '../format';
import { BandBadge } from './band-badge';

const BAND_ORDER: Band[] = ['STRONG', 'DEVELOPING', 'NEEDS_PRACTICE', 'NOT_ENOUGH_DATA'];
const BAR_COLOR: Record<Band, string> = {
  STRONG: 'bg-success',
  DEVELOPING: 'bg-info',
  NEEDS_PRACTICE: 'bg-warning',
  NOT_ENOUGH_DATA: 'bg-border-strong',
};

function PerformanceRow({
  entry,
  level,
}: {
  entry: PerformanceEntry;
  level: 'subject' | 'chapter' | 'topic';
}) {
  const showBar = entry.band !== 'NOT_ENOUGH_DATA' && entry.accuracy !== null;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={
            level === 'subject'
              ? 'text-lg font-extrabold'
              : level === 'chapter'
                ? 'font-bold'
                : 'font-semibold text-ink-secondary'
          }
        >
          {entry.name}
        </span>
        <BandBadge band={entry.band} />
      </div>
      <p className="text-sm text-muted">{describePerformance(entry)}</p>
      {showBar ? (
        <ProgressBar
          value={entry.accuracy ?? 0}
          label={`${entry.name} accuracy`}
          color={BAR_COLOR[entry.band]}
          size="sm"
        />
      ) : null}
    </div>
  );
}

/** Topic band counts — the honest one-line summary at the top of the breakdown. */
export function bandCounts(entries: PerformanceEntry[]): Record<Band, number> {
  const out: Record<Band, number> = {
    STRONG: 0,
    DEVELOPING: 0,
    NEEDS_PRACTICE: 0,
    NOT_ENOUGH_DATA: 0,
  };
  for (const e of entries) out[e.band] += 1;
  return out;
}

/**
 * Subject → chapter → topic performance with honest bands. Accuracy is only drawn when the API
 * has enough answers to judge; otherwise we say how many questions were answered.
 */
export function PerformanceBreakdown({ report }: { report: StudentPerformanceReport }) {
  if (report.subjects.length === 0) {
    return (
      <p className="text-muted">
        No practice answers yet. Once your student starts practicing, strengths and topics to work
        on will appear here.
      </p>
    );
  }
  const counts = bandCounts(report.topics);
  return (
    <div className="flex flex-col gap-5">
      {report.topics.length > 0 ? (
        <ul aria-label="Topics by band" className="flex flex-wrap gap-2">
          {BAND_ORDER.map((b) => (
            <li
              key={b}
              className="rounded-full bg-surface-muted px-3 py-1 text-sm font-semibold text-ink-secondary"
            >
              <span className="font-extrabold text-ink">{counts[b]}</span>{' '}
              {BAND_META[b].label.toLowerCase()}
            </li>
          ))}
        </ul>
      ) : null}
      <p className="text-sm text-muted">
        We only label a topic once at least {MIN_ATTEMPTS_FOR_INSIGHT} questions have been answered
        in it.
      </p>
      <ul className="flex flex-col gap-4">
        {report.subjects.map((subject) => {
          const chapters = report.chapters.filter((c) => c.subjectId === subject.id);
          return (
            <li
              key={subject.id}
              className="flex flex-col gap-4 rounded-card border border-border p-4 sm:p-5"
            >
              <PerformanceRow entry={subject} level="subject" />
              {chapters.length > 0 ? (
                <ul className="flex flex-col gap-2 border-t border-border pt-3">
                  {chapters.map((chapter) => {
                    const topics = report.topics.filter((t) => t.chapterId === chapter.id);
                    return (
                      <li key={chapter.id}>
                        <details className="group rounded-xl px-1">
                          <summary className="flex cursor-pointer list-none items-start gap-2 rounded-xl py-2 [&::-webkit-details-marker]:hidden">
                            <ChevronDown
                              className="mt-1 size-4 shrink-0 text-muted transition-transform group-open:rotate-180"
                              aria-hidden
                            />
                            <div className="flex-1">
                              <PerformanceRow entry={chapter} level="chapter" />
                            </div>
                          </summary>
                          {topics.length > 0 ? (
                            <ul className="mt-1 mb-2 ml-6 flex flex-col gap-3 border-l-2 border-border pl-4">
                              {topics.map((t) => (
                                <li key={t.id}>
                                  <PerformanceRow entry={t} level="topic" />
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mb-2 ml-6 text-sm text-muted">
                              No topic-level answers yet.
                            </p>
                          )}
                        </details>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
