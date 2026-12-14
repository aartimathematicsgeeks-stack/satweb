'use client';

import { useEffect } from 'react';
import { captureHandoff, handoffFromUrl, localStore } from './handoff';

/**
 * On /register/parent: keeps the free-assessment context from the link
 * (`?from=assessment&grade=…#focus=…`) in this browser for after sign-up. Renders nothing and
 * leaves the sign-up flow itself untouched.
 */
export function AssessmentHandoffCapture() {
  useEffect(() => {
    const h = handoffFromUrl(window.location.search, window.location.hash);
    if (h) captureHandoff(localStore(), h);
  }, []);
  return null;
}
