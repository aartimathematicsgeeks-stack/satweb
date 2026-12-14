/** Pure helpers for the revenue dashboard (no React). */
import { formatMoney } from '@/features/billing/format';

/** Categorical slots, fixed order (validated: light mode on #ffffff). Never cycled. */
export const SERIES = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100'] as const;
/** Lighter step of slot 1 for a companion segment (e.g. fees on top of net). */
export const SERIES_1_LIGHT = '#9ec5f4';
export const INK = {
  primary: '#0b0b0b',
  secondary: '#52514e',
  muted: '#898781',
  grid: '#e1e0d9',
  axis: '#c3c2b7',
} as const;

/** A "nice" axis maximum and evenly spaced ticks covering `max` (>= 1 tick above 0). */
export function niceScale(max: number, count = 4): { max: number; ticks: number[] } {
  if (!Number.isFinite(max) || max <= 0) return { max: 1, ticks: [0, 1] };
  const raw = max / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag;
  const top = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = 0; v <= top + step / 2; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
  return { max: top, ticks };
}

/** Share of a total as a rounded percent string ("0%" when total is 0). */
export function percent(part: number, total: number): string {
  if (!total) return '0%';
  const p = (part / total) * 100;
  return `${p < 10 && p > 0 ? p.toFixed(1) : Math.round(p)}%`;
}

/** "2026-11" → "Nov" (or "Nov 26" when `withYear`). */
export function monthLabel(month: string, withYear = false): string {
  const [y, m] = month.split('-').map(Number);
  const d = new Date(Date.UTC(y!, (m ?? 1) - 1, 1));
  return d.toLocaleDateString('en-US', {
    month: 'short',
    ...(withYear ? { year: '2-digit' } : {}),
    timeZone: 'UTC',
  });
}

/** Money in a currency's minor units, whole units for large values on axes. */
export function money(minor: number, currency: string): string {
  return formatMoney(minor, currency);
}

/** Compact axis label: 1234567 minor USD → "$12.3k". */
export function compactMoney(minor: number, currency: string): string {
  const major = minor / 100;
  const symbol = formatMoney(0, currency).replace(/[\d.,\s]/g, '') || `${currency} `;
  const abs = Math.abs(major);
  const v =
    abs >= 1e6
      ? `${(major / 1e6).toFixed(1).replace(/\.0$/, '')}M`
      : abs >= 1e3
        ? `${(major / 1e3).toFixed(1).replace(/\.0$/, '')}k`
        : `${Math.round(major)}`;
  return `${symbol}${v}`;
}

/** Donut arc path from angle a0 to a1 (radians, 0 = 12 o'clock, clockwise). */
export function arcPath(cx: number, cy: number, r: number, inner: number, a0: number, a1: number) {
  const pt = (rad: number, a: number) => [cx + rad * Math.sin(a), cy - rad * Math.cos(a)] as const;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [x0, y0] = pt(r, a0);
  const [x1, y1] = pt(r, a1);
  const [x2, y2] = pt(inner, a1);
  const [x3, y3] = pt(inner, a0);
  return `M${x0} ${y0}A${r} ${r} 0 ${large} 1 ${x1} ${y1}L${x2} ${y2}A${inner} ${inner} 0 ${large} 0 ${x3} ${y3}Z`;
}
