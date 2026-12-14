'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { Users } from 'lucide-react';
import { useEffect } from 'react';
import { create } from 'zustand';
import { Button, StudentAvatar } from '@/components/ui';
import { useSession } from '@/store/session';
import { classifyError } from './errors';

interface ExpiryState {
  expired: boolean;
  markExpired: () => void;
  reset: () => void;
}

/** Set when any student request returns 401 (or the token's expiry time passes). */
export const useSessionExpiry = create<ExpiryState>((set) => ({
  expired: false,
  markExpired: () => set({ expired: true }),
  reset: () => set({ expired: false }),
}));

/**
 * Report an error from a request path that does not go through TanStack Query (exam autosave,
 * submit…). Returns true when it was an expired student session.
 */
export function reportStudentError(e: unknown): boolean {
  if (classifyError(e) !== 'auth') return false;
  useSessionExpiry.getState().markExpired();
  return true;
}

/** Query string the parent area can read to show a gentle "session ended" note. */
export const SESSION_ENDED_NOTICE = 'student-session-ended';

/**
 * Watches every student query/mutation for 401s and the token's own expiry time.
 * Mounted once by the student layout. Returns whether the session has ended.
 */
export function useStudentSessionGuard(): boolean {
  const qc = useQueryClient();
  const expiresAt = useSession((s) => s.student?.expiresAt);

  useEffect(() => {
    const unsubQ = qc.getQueryCache().subscribe((event) => {
      if (event.type === 'updated' && event.action.type === 'error')
        reportStudentError(event.action.error);
    });
    const unsubM = qc.getMutationCache().subscribe((event) => {
      if (event.type === 'updated' && event.action.type === 'error')
        reportStudentError(event.action.error);
    });
    return () => {
      unsubQ();
      unsubM();
    };
  }, [qc]);

  useEffect(() => {
    if (!expiresAt) return;
    const ms = new Date(expiresAt).getTime() - Date.now();
    if (!Number.isFinite(ms)) return;
    // setTimeout overflows above ~24.8 days; student tokens are far shorter-lived.
    const t = setTimeout(
      () => useSessionExpiry.getState().markExpired(),
      Math.max(0, Math.min(ms, 2 ** 31 - 1)),
    );
    return () => clearTimeout(t);
  }, [expiresAt]);

  return useSessionExpiry((s) => s.expired);
}

/**
 * Leaves the student profile and returns to the parent area with a gentle notice.
 */
export function useLeaveExpiredSession() {
  const qc = useQueryClient();
  const router = useRouter();
  return () => {
    const current = useSession.getState().student;
    const studentId = current?.student.id;
    useSession.getState().exitStudent();
    qc.removeQueries({ queryKey: ['student'] });
    useSessionExpiry.getState().reset();
    router.replace(
      `/parent?notice=${SESSION_ENDED_NOTICE}${studentId ? `&student=${encodeURIComponent(studentId)}` : ''}`,
    );
  };
}

/** Gentle full-screen notice shown instead of the student area once the session has ended. */
export function SessionExpiredNotice() {
  const student = useSession((s) => s.student);
  const leave = useLeaveExpiredSession();
  return (
    <div
      role="alertdialog"
      aria-labelledby="session-ended-title"
      aria-describedby="session-ended-body"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4"
    >
      <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border border-border bg-surface p-8 text-center shadow-raised">
        {student ? <StudentAvatar avatar={student.student.avatar} size={72} /> : null}
        <h2 id="session-ended-title" className="text-2xl font-extrabold">
          Session ended
        </h2>
        <p id="session-ended-body" className="text-ink-secondary">
          Your study session has ended. Everything you finished is saved. Ask your parent to open
          your profile again.
        </p>
        <Button icon={Users} onClick={leave} autoFocus>
          Go to parent area
        </Button>
      </div>
    </div>
  );
}
