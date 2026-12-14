'use client';

import { useCallback, useEffect, useRef } from 'react';

/**
 * Measures time the page was actually visible since `resetKey` last changed, using the monotonic
 * `performance.now()`. Counting pauses while the tab is hidden and while the route is hidden by
 * React <Activity> (effects are cleaned up then).
 */
export function useVisibleTimer(resetKey: string) {
  const accumulated = useRef(0);
  const startedAt = useRef<number | null>(null);
  const lastKey = useRef<string | null>(null);

  useEffect(() => {
    // Re-running for the same key means the route was shown again after <Activity> hid it: keep counting.
    if (lastKey.current !== resetKey) accumulated.current = 0;
    lastKey.current = resetKey;
    startedAt.current = document.visibilityState === 'visible' ? performance.now() : null;
    const onVis = () => {
      if (document.visibilityState === 'hidden' && startedAt.current !== null) {
        accumulated.current += performance.now() - startedAt.current;
        startedAt.current = null;
      } else if (document.visibilityState === 'visible' && startedAt.current === null) {
        startedAt.current = performance.now();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      if (startedAt.current !== null) accumulated.current += performance.now() - startedAt.current;
      startedAt.current = null;
    };
  }, [resetKey]);

  return useCallback(
    () =>
      accumulated.current +
      (startedAt.current !== null ? performance.now() - startedAt.current : 0),
    [],
  );
}
