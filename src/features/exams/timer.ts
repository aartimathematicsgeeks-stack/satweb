/**
 * Server-authoritative exam countdown.
 *
 * The device clock may be wrong by minutes (or change mid-exam), so we never compare it with the
 * server's `deadlineAt`/`serverNow`. Each response's `remainingMs` is anchored to a local
 * *monotonic* receipt time (`performance.now()`): `localDeadline = receivedAt + remainingMs`.
 * Every later response (attempt load, each autosave, pause/resume) re-anchors the deadline, so
 * drift never accumulates for longer than one save interval.
 */
import { useEffect, useState } from 'react';

/** Monotonic clock in ms (immune to wall-clock changes). */
export const monotonicNow = (): number =>
  typeof performance !== 'undefined' ? performance.now() : Date.now();

export interface TimerAnchor {
  /** `remainingMs` reported by the server. */
  remainingMs: number;
  /** Local monotonic time when that response was received. */
  receivedAt: number;
  /** When true (PAUSED), the countdown is frozen at `remainingMs`. */
  frozen: boolean;
}

export function anchorFrom(remainingMs: number, receivedAt: number, frozen = false): TimerAnchor {
  return {
    remainingMs: Math.max(0, Number.isFinite(remainingMs) ? remainingMs : 0),
    receivedAt,
    frozen,
  };
}

/** Local (monotonic) deadline derived from an anchor. */
export function localDeadline(anchor: TimerAnchor): number {
  return anchor.receivedAt + anchor.remainingMs;
}

/** Milliseconds left at local monotonic time `now`. */
export function remainingAt(anchor: TimerAnchor, now: number): number {
  if (anchor.frozen) return anchor.remainingMs;
  return Math.max(0, localDeadline(anchor) - now);
}

/** "1:05:09", "45:00", "0:07". */
export function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

/** Screen-reader friendly version: "12 minutes 5 seconds left". */
export function spokenClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  if (m === 0) return `${s} seconds left`;
  return `${m} minute${m === 1 ? '' : 's'}${s ? ` ${s} seconds` : ''} left`;
}

export type TimeWarning = 'none' | 'five' | 'one' | 'over';

export function warningLevel(ms: number): TimeWarning {
  if (ms <= 0) return 'over';
  if (ms <= 60_000) return 'one';
  if (ms <= 5 * 60_000) return 'five';
  return 'none';
}

/**
 * Ticks the countdown from an anchor (≈4×/s so the display never lags a full second).
 * Under React <Activity> the interval is cleaned up while the route is hidden and restarts when
 * shown; because the anchor is monotonic the value is correct again immediately.
 */
export function useCountdown(anchor: TimerAnchor | null, now: () => number = monotonicNow): number {
  const [nowMs, setNowMs] = useState(() => now());
  useEffect(() => {
    if (!anchor || anchor.frozen) return;
    const t = setInterval(() => setNowMs(now()), 250);
    return () => clearInterval(t);
  }, [anchor, now]);
  if (!anchor) return 0;
  return remainingAt(anchor, Math.max(nowMs, anchor.receivedAt));
}
