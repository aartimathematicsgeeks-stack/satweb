'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/** Warns before the tab is closed or reloaded while there are unsaved changes. */
export function useUnsavedChanges(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      // Legacy browsers need returnValue set.
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    // Cleanup also runs when the route is hidden by <Activity>, so hidden editors never block.
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);
}

/**
 * Runs `reset` when the component is hidden (route preserved by <Activity> after navigation)
 * or unmounted — used to close transient dialogs and clear stale banners.
 */
export function useResetOnHide(reset: () => void) {
  const ref = useRef(reset);
  useLayoutEffect(() => {
    ref.current = reset;
  });
  useLayoutEffect(() => () => ref.current(), []);
}

export type Flash = { tone: 'success' | 'danger' | 'warning' | 'info'; message: string } | null;

/** Page-level success/error banner state. Success messages auto-dismiss; all clear on hide. */
export function useFlash(autoDismissMs = 6000) {
  const [flash, setFlash] = useState<Flash>(null);
  useEffect(() => {
    if (!flash || flash.tone !== 'success') return;
    const t = setTimeout(() => setFlash(null), autoDismissMs);
    return () => clearTimeout(t);
  }, [flash, autoDismissMs]);
  useResetOnHide(() => setFlash(null));
  const success = useCallback((message: string) => setFlash({ tone: 'success', message }), []);
  const error = useCallback((message: string) => setFlash({ tone: 'danger', message }), []);
  const clear = useCallback(() => setFlash(null), []);
  return { flash, setFlash, success, error, clear };
}

/** Cmd/Ctrl+S runs `save` (editors). */
export function useSaveShortcut(save: () => void, enabled: boolean) {
  const ref = useRef(save);
  useEffect(() => {
    ref.current = save;
  });
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        ref.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled]);
}
