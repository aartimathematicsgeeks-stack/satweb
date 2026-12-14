'use client';

import { create } from 'zustand';

/**
 * Set while an auth form is mid-flight (sign-in, sign-up, onboarding). The session store
 * changes several times during these flows; the (auth) layout must not redirect until the
 * form itself decides where to go.
 */
export const useAuthFlow = create<{ busy: boolean; setBusy: (busy: boolean) => void }>((set) => ({
  busy: false,
  setBusy: (busy) => set({ busy }),
}));
