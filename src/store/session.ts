'use client';

import type { Session } from '@supabase/supabase-js';
import { create } from 'zustand';
import { RoleCode } from '@/shared/constants';
import type { MeResponse, StudentSummary } from '@/shared/types';

const STUDENT_KEY = 'satprep.studentSession';

export interface StudentSession {
  token: string;
  expiresAt: string;
  student: StudentSummary;
}

export type AppMode = 'guest' | 'parent' | 'staff' | 'student' | 'onboarding';

interface SessionState {
  /** True once persisted sessions have been restored on the client. */
  ready: boolean;
  session: Session | null;
  me: MeResponse | null;
  /** Active child learning profile (student mode). */
  student: StudentSession | null;
  setReady: () => void;
  setSession: (s: Session | null) => void;
  setMe: (me: MeResponse | null) => void;
  enterStudent: (s: StudentSession) => void;
  exitStudent: () => void;
  restoreStudent: () => void;
  clear: () => void;
}

const storage = {
  get: (k: string) => (typeof window === 'undefined' ? null : window.localStorage.getItem(k)),
  set: (k: string, v: string) => typeof window !== 'undefined' && window.localStorage.setItem(k, v),
  remove: (k: string) => typeof window !== 'undefined' && window.localStorage.removeItem(k),
};

export const useSession = create<SessionState>((set) => ({
  ready: false,
  session: null,
  me: null,
  student: null,
  setReady: () => set({ ready: true }),
  setSession: (session) => set({ session }),
  setMe: (me) => set({ me }),
  enterStudent: (student) => {
    storage.set(STUDENT_KEY, JSON.stringify(student));
    set({ student });
  },
  exitStudent: () => {
    storage.remove(STUDENT_KEY);
    set({ student: null });
  },
  restoreStudent: () => {
    const raw = storage.get(STUDENT_KEY);
    if (!raw) return;
    try {
      const s = JSON.parse(raw) as StudentSession;
      if (new Date(s.expiresAt).getTime() > Date.now() + 60_000) set({ student: s });
      else storage.remove(STUDENT_KEY);
    } catch {
      storage.remove(STUDENT_KEY);
    }
  },
  clear: () => {
    storage.remove(STUDENT_KEY);
    set({ session: null, me: null, student: null });
  },
}));

const STAFF_ROLES: RoleCode[] = [
  RoleCode.SUPER_ADMIN,
  RoleCode.CONTENT_MANAGER,
  RoleCode.CONTENT_REVIEWER,
  RoleCode.TEACHER,
];

export function isStaff(me: MeResponse | null): boolean {
  return !!me?.user.roles.some((r) => STAFF_ROLES.includes(r));
}
export function isParent(me: MeResponse | null): boolean {
  return !!me?.parent && !!me.user.roles.includes(RoleCode.PARENT);
}

/** Derived mode used by route guards. Student mode wins while a child profile is open. */
export function selectMode(s: Pick<SessionState, 'session' | 'me' | 'student'>): AppMode {
  if (s.student) return 'student';
  if (!s.session) return 'guest';
  if (!s.me || s.me.onboardingRequired) return 'onboarding';
  if (isParent(s.me)) return 'parent';
  if (isStaff(s.me)) return 'staff';
  return 'onboarding';
}

export function useMode(): AppMode {
  return useSession((s) => selectMode(s));
}

export function homeFor(mode: AppMode): string {
  switch (mode) {
    case 'student':
      return '/student';
    case 'parent':
      return '/parent';
    case 'staff':
      return '/admin';
    case 'onboarding':
      return '/onboarding';
    default:
      return '/';
  }
}
