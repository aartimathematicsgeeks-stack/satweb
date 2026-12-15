'use client';

import { Medal } from 'lucide-react';
import Link from 'next/link';
import type { LeaderboardRow } from '@/shared/types';
import { Badge, Card, StudentAvatar } from '@/components/ui';
import { cn } from '@/lib/cn';
import { duration, scoreText } from './format';

const STATUS: Record<
  LeaderboardRow['status'],
  { label: string; tone: 'neutral' | 'warning' | 'danger' | 'info' }
> = {
  SUBMITTED: { label: 'Submitted', tone: 'neutral' },
  IN_PROGRESS: { label: 'In progress', tone: 'info' },
  NOT_STARTED: { label: 'Not taken yet', tone: 'neutral' },
  ABSENT: { label: 'Absent', tone: 'danger' },
};

const MEDAL = ['text-amber-500', 'text-slate-400', 'text-orange-700'];

/**
 * One assignment's leaderboard: ranked students by score (equal scores share a rank), then those
 * still taking it, then those who haven't (absent once it has closed; never ranked).
 */
export function Leaderboard({
  rows,
  provisional,
  nameHref,
  resultHref,
}: {
  rows: LeaderboardRow[];
  provisional: boolean;
  /** Staff: link a name to the student's page. */
  nameHref?: (row: LeaderboardRow) => string | null;
  /** Link to an attempt's result (staff: any; families: their own). */
  resultHref?: (row: LeaderboardRow) => string | null;
}) {
  const ranked = rows.filter((r) => r.rank !== null).length;
  return (
    <Card className="flex flex-col gap-3 p-0">
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-5">
        <h2 className="text-lg font-extrabold">Leaderboard</h2>
        <p className="text-sm text-muted">
          {ranked} ranked
          {provisional ? ' so far · ranks can change until it closes' : ''}
        </p>
      </div>
      {rows.length ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs tracking-wide text-muted uppercase">
                <th className="px-5 py-2 font-bold">Rank</th>
                <th className="py-2 pr-3 font-bold">Student</th>
                <th className="py-2 pr-3 text-right font-bold">Score</th>
                <th className="py-2 pr-3 text-right font-bold">%</th>
                <th className="hidden py-2 pr-3 text-right font-bold sm:table-cell">Time</th>
                <th className="py-2 pr-5 text-right font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const name = nameHref?.(r);
                const result = resultHref?.(r);
                return (
                  <tr
                    key={r.studentId ?? `${r.displayName}-${i}`}
                    className={cn(
                      'border-b border-border last:border-0',
                      r.isYou && 'bg-primary-soft',
                    )}
                  >
                    <td className="px-5 py-2.5 font-extrabold tabular-nums">
                      {r.rank !== null ? (
                        <span className="inline-flex items-center gap-1">
                          {r.rank <= 3 ? (
                            <Medal className={cn('size-4', MEDAL[r.rank - 1])} aria-hidden />
                          ) : null}
                          {r.rank}
                        </span>
                      ) : (
                        <span className="text-muted">–</span>
                      )}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className="flex items-center gap-2">
                        <StudentAvatar avatar={r.avatar} size={28} />
                        {name ? (
                          <Link href={name} className="font-bold hover:underline">
                            {r.displayName}
                          </Link>
                        ) : (
                          <span className="font-bold">{r.displayName}</span>
                        )}
                        {r.isYou ? <Badge tone="primary">You</Badge> : null}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-right tabular-nums">
                      {result && r.score !== null ? (
                        <Link href={result} className="font-semibold text-primary hover:underline">
                          {scoreText(r)}
                        </Link>
                      ) : (
                        scoreText(r)
                      )}
                    </td>
                    <td className="py-2.5 pr-3 text-right tabular-nums">
                      {r.percentage !== null ? `${Math.round(r.percentage)}%` : '–'}
                    </td>
                    <td className="hidden py-2.5 pr-3 text-right tabular-nums sm:table-cell">
                      {duration(r.timeSpentSec)}
                    </td>
                    <td className="py-2.5 pr-5 text-right">
                      <Badge tone={STATUS[r.status].tone}>{STATUS[r.status].label}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="px-5 pb-5 text-sm text-muted">No students in this class yet.</p>
      )}
    </Card>
  );
}
