'use client';

import { useState, type ReactNode } from 'react';
import { Card } from '@/components/ui';
import { cn } from '@/lib/cn';
import { INK, arcPath, niceScale, percent } from './format';

// ------------------------------------------------------------------ frame

/** A chart card with a title, a legend, and a Chart/Table switch (the table is the accessible view). */
export function ChartCard({
  title,
  subtitle,
  legend,
  chart,
  table,
  empty,
}: {
  title: string;
  subtitle?: string;
  legend?: ReactNode;
  chart: ReactNode;
  table: ReactNode;
  /** Shown instead of the chart when there's nothing to plot. */
  empty?: string | null;
}) {
  const [view, setView] = useState<'chart' | 'table'>('chart');
  return (
    <Card className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-extrabold">{title}</h3>
          {subtitle ? <p className="text-sm text-muted">{subtitle}</p> : null}
        </div>
        {!empty ? (
          <div className="inline-flex rounded-full bg-surface-muted p-0.5 text-xs font-bold">
            {(['chart', 'table'] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1 capitalize',
                  view === v ? 'bg-surface text-ink shadow-card' : 'text-muted hover:text-ink',
                )}
              >
                {v}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      {empty ? (
        <p className="py-6 text-center text-sm text-muted">{empty}</p>
      ) : view === 'chart' ? (
        <>
          {legend}
          {chart}
        </>
      ) : (
        <div className="overflow-x-auto">{table}</div>
      )}
    </Card>
  );
}

export function Legend({
  items,
  shape = 'rect',
}: {
  items: { label: string; color: string; value?: string }[];
  shape?: 'rect' | 'line';
}) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm" style={{ color: INK.secondary }}>
      {items.map((i) => (
        <li key={i.label} className="inline-flex items-center gap-1.5">
          <span
            aria-hidden
            className={shape === 'rect' ? 'size-3 rounded-[3px]' : 'h-0.5 w-4 rounded'}
            style={{ background: i.color }}
          />
          {i.label}
          {i.value ? <strong className="ml-1 text-ink">{i.value}</strong> : null}
        </li>
      ))}
    </ul>
  );
}

/** A plain data table for the "Table" view. First column is the label; numbers right-aligned. */
export function DataTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <table className="w-full text-sm tabular-nums">
      <thead>
        <tr className="text-left text-xs font-bold tracking-wide text-muted uppercase">
          {head.map((h, i) => (
            <th key={h} className={cn('px-2 py-2', i > 0 && 'text-right')}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-t border-border">
            {r.map((c, j) => (
              <td key={j} className={cn('px-2 py-2', j > 0 && 'text-right')}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Tooltip({
  left,
  title,
  rows,
}: {
  /** 0–1 across the chart. */
  left: number;
  title: string;
  rows: { label: string; value: string; color?: string }[];
}) {
  return (
    <div
      role="status"
      className="pointer-events-none absolute top-0 z-10 min-w-40 rounded-xl border border-border bg-surface px-3 py-2 text-sm shadow-raised"
      style={{
        left: `${Math.min(Math.max(left * 100, 0), 100)}%`,
        transform: `translateX(${left > 0.6 ? '-105%' : '5%'})`,
      }}
    >
      <p className="mb-1 text-xs font-bold text-muted">{title}</p>
      {rows.map((r) => (
        <p key={r.label} className="flex items-center justify-between gap-4 tabular-nums">
          <span className="inline-flex items-center gap-1.5" style={{ color: INK.secondary }}>
            {r.color ? (
              <span aria-hidden className="h-0.5 w-3 rounded" style={{ background: r.color }} />
            ) : null}
            {r.label}
          </span>
          <strong className="text-ink">{r.value}</strong>
        </p>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------ bars

export interface BarSeries {
  label: string;
  color: string;
  values: number[];
}

const W = 640;
const H = 220;
const PAD = { top: 12, right: 8, bottom: 26, left: 52 };

/**
 * Vertical bars per category; several series stack (bottom → top in series order). One y-axis.
 * Hover/focus a bar for every series' value at that category plus `extra` rows.
 */
export function BarChart({
  categories,
  series,
  axis,
  value,
  extra,
  title,
}: {
  categories: string[];
  series: BarSeries[];
  /** Axis tick label. */
  axis: (v: number) => string;
  /** Tooltip value. */
  value: (v: number) => string;
  extra?: (i: number) => { label: string; value: string }[];
  /** Tooltip title per category. */
  title: (i: number) => string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const totals = categories.map((_, i) =>
    series.reduce((a, s) => a + Math.max(0, s.values[i] ?? 0), 0),
  );
  const { max, ticks } = niceScale(Math.max(...totals, 0));
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const slot = plotW / Math.max(categories.length, 1);
  const barW = Math.min(36, slot * 0.6);
  const y = (v: number) => PAD.top + plotH - (v / max) * plotH;
  const every = Math.ceil(categories.length / 12);
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Bar chart"
      >
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(t)}
              y2={y(t)}
              stroke={t === 0 ? INK.axis : INK.grid}
              strokeWidth={1}
            />
            <text x={PAD.left - 6} y={y(t) + 4} textAnchor="end" fontSize={11} fill={INK.muted}>
              {axis(t)}
            </text>
          </g>
        ))}
        {categories.map((c, i) => {
          const x = PAD.left + slot * i + (slot - barW) / 2;
          let base = 0;
          const segs = series.map((s, k) => {
            const v = Math.max(0, s.values[i] ?? 0);
            const top = base + v;
            const isTop = series.slice(k + 1).every((n) => !(n.values[i] ?? 0));
            const y0 = y(base);
            const y1 = y(top);
            base = top;
            if (v <= 0) return null;
            // 2px surface gap between stacked segments; 4px rounded data-end on the top segment.
            const h = Math.max(0, y0 - y1 - (k > 0 ? 2 : 0));
            return isTop ? (
              <path
                key={s.label}
                d={`M${x} ${y1 + h}V${y1 + 4}Q${x} ${y1} ${x + 4} ${y1}H${x + barW - 4}Q${x + barW} ${y1} ${x + barW} ${y1 + 4}V${y1 + h}Z`}
                fill={s.color}
                opacity={hover === null || hover === i ? 1 : 0.55}
              />
            ) : (
              <rect
                key={s.label}
                x={x}
                y={y1}
                width={barW}
                height={h}
                fill={s.color}
                opacity={hover === null || hover === i ? 1 : 0.55}
              />
            );
          });
          return (
            <g key={c}>
              {segs}
              {i % every === 0 ? (
                <text x={x + barW / 2} y={H - 8} textAnchor="middle" fontSize={11} fill={INK.muted}>
                  {c}
                </text>
              ) : null}
              <rect
                x={PAD.left + slot * i}
                y={PAD.top}
                width={slot}
                height={plotH}
                fill="transparent"
                tabIndex={0}
                aria-label={`${title(i)}: ${series.map((s) => `${s.label} ${value(s.values[i] ?? 0)}`).join(', ')}`}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="outline-none"
              />
            </g>
          );
        })}
      </svg>
      {hover !== null ? (
        <Tooltip
          left={(PAD.left + slot * (hover + 0.5)) / W}
          title={title(hover)}
          rows={[
            ...series.map((s) => ({
              label: s.label,
              value: value(s.values[hover] ?? 0),
              color: s.color,
            })),
            ...(extra?.(hover) ?? []),
          ]}
        />
      ) : null}
    </div>
  );
}

// ------------------------------------------------------------------ lines

/** Lines over months on one shared count axis, with a crosshair that snaps to the month. */
export function LineChart({
  categories,
  series,
  title,
}: {
  categories: string[];
  series: BarSeries[];
  title: (i: number) => string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const { max, ticks } = niceScale(Math.max(...series.flatMap((s) => s.values), 0));
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const n = Math.max(categories.length - 1, 1);
  const x = (i: number) => PAD.left + (plotW * i) / n;
  const y = (v: number) => PAD.top + plotH - (v / max) * plotH;
  const every = Math.ceil(categories.length / 12);
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Line chart"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * W;
          setHover(
            Math.min(categories.length - 1, Math.max(0, Math.round(((px - PAD.left) / plotW) * n))),
          );
        }}
        onPointerLeave={() => setHover(null)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(t)}
              y2={y(t)}
              stroke={t === 0 ? INK.axis : INK.grid}
              strokeWidth={1}
            />
            <text x={PAD.left - 6} y={y(t) + 4} textAnchor="end" fontSize={11} fill={INK.muted}>
              {t}
            </text>
          </g>
        ))}
        {categories.map((c, i) =>
          i % every === 0 ? (
            <text key={c} x={x(i)} y={H - 8} textAnchor="middle" fontSize={11} fill={INK.muted}>
              {c}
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
            strokeWidth={1}
          />
        ) : null}
        {series.map((s) => (
          <g key={s.label}>
            <polyline
              points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {hover !== null ? (
              <circle
                cx={x(hover)}
                cy={y(s.values[hover] ?? 0)}
                r={4}
                fill={s.color}
                stroke="#ffffff"
                strokeWidth={2}
              />
            ) : null}
          </g>
        ))}
      </svg>
      {hover !== null ? (
        <Tooltip
          left={x(hover) / W}
          title={title(hover)}
          rows={series.map((s) => ({
            label: s.label,
            value: String(s.values[hover] ?? 0),
            color: s.color,
          }))}
        />
      ) : null}
    </div>
  );
}

// ------------------------------------------------------------------ donut

export interface Slice {
  label: string;
  count: number;
  color: string;
}

/** Donut of shares with the total in the middle; the legend carries counts and percentages. */
export function Donut({ slices, centre }: { slices: Slice[]; centre: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = slices.reduce((a, s) => a + s.count, 0);
  const R = 70;
  const r = 46;
  const gap = slices.filter((s) => s.count > 0).length > 1 ? 0.03 : 0; // 2px-ish surface gap
  let a = 0;
  return (
    <div className="flex flex-wrap items-center gap-5">
      <svg viewBox="0 0 160 160" className="size-36 shrink-0" role="img" aria-label={centre}>
        {total === 0 ? (
          <circle
            cx={80}
            cy={80}
            r={(R + r) / 2}
            fill="none"
            stroke={INK.grid}
            strokeWidth={R - r}
          />
        ) : (
          slices.map((s, i) => {
            if (!s.count) return null;
            const span = (s.count / total) * Math.PI * 2;
            const a0 = a + gap / 2;
            const a1 = a + span - gap / 2;
            a += span;
            const full = span >= Math.PI * 2 - 1e-6;
            return full ? (
              <circle
                key={s.label}
                cx={80}
                cy={80}
                r={(R + r) / 2}
                fill="none"
                stroke={s.color}
                strokeWidth={R - r}
              />
            ) : (
              <path
                key={s.label}
                d={arcPath(80, 80, hover === i ? R + 3 : R, r, a0, a1)}
                fill={s.color}
                tabIndex={0}
                aria-label={`${s.label}: ${s.count} (${percent(s.count, total)})`}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="outline-none"
              />
            );
          })
        )}
        <text x={80} y={78} textAnchor="middle" fontSize={22} fontWeight={800} fill={INK.primary}>
          {hover !== null ? slices[hover]!.count : total}
        </text>
        <text x={80} y={96} textAnchor="middle" fontSize={10} fill={INK.muted}>
          {hover !== null ? slices[hover]!.label : centre}
        </text>
      </svg>
      <ul className="flex min-w-0 flex-col gap-1.5 text-sm">
        {slices.map((s) => (
          <li key={s.label} className="flex items-center gap-2" style={{ color: INK.secondary }}>
            <span
              aria-hidden
              className="size-3 shrink-0 rounded-[3px]"
              style={{ background: s.color }}
            />
            <span className="min-w-0 truncate">{s.label}</span>
            <strong className="ml-auto pl-3 text-ink tabular-nums">{s.count}</strong>
            <span className="w-12 text-right text-xs tabular-nums">{percent(s.count, total)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Used vs total as a thin bar with both numbers written out. */
export function Meter({ used, total, label }: { used: number; total: number; label: string }) {
  const pct = total ? Math.min(100, (used / total) * 100) : 0;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-sm">
        <span className="text-ink-secondary">{label}</span>
        <span className="tabular-nums">
          <strong>{used}</strong> of {total} ({percent(used, total)})
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full" style={{ background: INK.grid }}>
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: '#2a78d6' }} />
      </div>
    </div>
  );
}
