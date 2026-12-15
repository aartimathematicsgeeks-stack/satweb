'use client';

import { useState } from 'react';
import type { RankPoint } from '@/shared/types';
import { ChartCard } from '@/features/admin/revenue/charts';
import { INK } from '@/features/admin/revenue/format';
import { KIND_LABEL, shortDay } from './format';

const W = 640;
const H = 220;
const PAD = { top: 14, right: 16, bottom: 28, left: 40 };
const LINE = '#0E7490';

/** Integer ticks from 1 to `max`, about five of them, always including 1 and `max`. */
function rankTicks(max: number): number[] {
  const step = Math.max(1, Math.ceil((max - 1) / 4));
  const ticks: number[] = [];
  for (let r = 1; r < max; r += step) ticks.push(r);
  ticks.push(max);
  return [...new Set(ticks)];
}

/**
 * Rank after each assignment, oldest first. Rank 1 is at the top, so a rising line is progress.
 * A hollow dot is a provisional rank (the assignment is still open).
 */
export function RankTimeline({
  points,
  title = 'Rank over time',
}: {
  points: RankPoint[];
  title?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(2, ...points.map((p) => p.rankedCount));
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const n = Math.max(points.length - 1, 1);
  const x = (i: number) =>
    points.length === 1 ? PAD.left + plotW / 2 : PAD.left + (plotW * i) / n;
  const y = (rank: number) => PAD.top + ((rank - 1) / (max - 1)) * plotH;
  const every = Math.ceil(points.length / 8);
  const p = hover !== null ? points[hover] : null;
  return (
    <ChartCard
      title={title}
      subtitle="Rank in each teacher assignment (1 is the top). Higher on the chart is better."
      empty={points.length ? null : 'Ranks appear here after the first assignment is submitted.'}
      chart={
        <div className="relative">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="block h-auto w-full"
            role="img"
            aria-label={`Rank over ${points.length} assignments`}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const px = ((e.clientX - r.left) / r.width) * W;
              setHover(
                points.length === 1
                  ? 0
                  : Math.min(
                      points.length - 1,
                      Math.max(0, Math.round(((px - PAD.left) / plotW) * n)),
                    ),
              );
            }}
            onPointerLeave={() => setHover(null)}
          >
            {rankTicks(max).map((t) => (
              <g key={t}>
                <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke={INK.grid} />
                <text x={PAD.left - 8} y={y(t) + 4} textAnchor="end" fontSize={11} fill={INK.muted}>
                  {t === 1 ? '1st' : t}
                </text>
              </g>
            ))}
            {points.map((pt, i) =>
              i % every === 0 ? (
                <text
                  key={pt.assignmentId}
                  x={x(i)}
                  y={H - 8}
                  textAnchor="middle"
                  fontSize={11}
                  fill={INK.muted}
                >
                  {shortDay(pt.date)}
                </text>
              ) : null,
            )}
            {hover !== null ? (
              <line
                x1={x(hover)}
                x2={x(hover)}
                y1={PAD.top}
                y2={PAD.top + plotH}
                stroke={INK.axis}
              />
            ) : null}
            {points.length > 1 ? (
              <polyline
                points={points.map((pt, i) => `${x(i)},${y(pt.rank)}`).join(' ')}
                fill="none"
                stroke={LINE}
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            ) : null}
            {points.map((pt, i) => (
              <circle
                key={pt.assignmentId}
                cx={x(i)}
                cy={y(pt.rank)}
                r={hover === i ? 6 : 4.5}
                fill={pt.provisional ? '#ffffff' : LINE}
                stroke={LINE}
                strokeWidth={2}
              />
            ))}
          </svg>
          {p ? (
            <div
              role="status"
              className="pointer-events-none absolute top-0 z-10 min-w-44 rounded-xl border border-border bg-surface px-3 py-2 text-sm shadow-raised"
              style={{
                left: `${(x(hover as number) / W) * 100}%`,
                transform: `translateX(${x(hover as number) / W > 0.6 ? '-105%' : '5%'})`,
              }}
            >
              <p className="text-xs font-bold text-muted">
                {shortDay(p.date)} · {KIND_LABEL[p.kind]}
              </p>
              <p className="font-bold">{p.title}</p>
              <p className="tabular-nums">
                Rank <strong>{p.rank}</strong> of {p.rankedCount} · {Math.round(p.percentage)}%
                {p.provisional ? ' (so far)' : ''}
              </p>
            </div>
          ) : null}
        </div>
      }
      table={
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="py-1 pr-3 font-bold">Date</th>
              <th className="py-1 pr-3 font-bold">Assignment</th>
              <th className="py-1 pr-3 font-bold">Rank</th>
              <th className="py-1 font-bold">Score</th>
            </tr>
          </thead>
          <tbody>
            {points.map((pt) => (
              <tr key={pt.assignmentId} className="border-t border-border">
                <td className="py-1.5 pr-3 whitespace-nowrap">{shortDay(pt.date)}</td>
                <td className="py-1.5 pr-3">{pt.title}</td>
                <td className="py-1.5 pr-3 tabular-nums">
                  {pt.rank} of {pt.rankedCount}
                  {pt.provisional ? ' (so far)' : ''}
                </td>
                <td className="py-1.5 tabular-nums">{Math.round(pt.percentage)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    />
  );
}
