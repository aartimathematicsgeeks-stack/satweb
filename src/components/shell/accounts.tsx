'use client';

import { useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Lock, LogOut } from 'lucide-react';
import { useState } from 'react';
import { Button, ConfirmDialog, Dialog, StudentAvatar, TextField } from '@/components/ui';
import {
  hasGoogleLogin,
  hasPasswordLogin,
  signOut,
  verifyParentPassword,
  verifyParentWithGoogle,
} from '@/features/auth/auth';
import { GoogleButton } from '@/features/auth-ui/google-button';
import { gradeName } from '@/shared/copy/grade';
import { isParent, useSession } from '@/store/session';

/** Signed-in parent/staff identity + sign out. */
export function AccountMenu() {
  const me = useSession((s) => s.me);
  const router = useRouter();
  const qc = useQueryClient();
  const pathname = usePathname();
  const [confirm, setConfirm] = useState(false);
  if (!me) return null;
  // Staff who are also parents switch between the two areas here.
  const inAdmin = pathname.startsWith('/admin');
  const switchTo = inAdmin && isParent(me) ? { href: '/parent', label: 'Parent area' } : null;
  return (
    <div className="flex flex-col gap-2">
      <div className="min-w-0">
        <p className="truncate font-bold">{me.user.name ?? 'Account'}</p>
        <p className="truncate text-xs text-muted">{me.user.email}</p>
      </div>
      {switchTo ? (
        <Link
          href={switchTo.href}
          className="inline-flex min-h-9 items-center self-start px-3 text-sm font-bold text-primary hover:underline"
        >
          {switchTo.label}
        </Link>
      ) : null}
      <Button
        variant="ghost"
        size="sm"
        icon={LogOut}
        className="self-start"
        onClick={() => setConfirm(true)}
      >
        Sign out
      </Button>
      <ConfirmDialog
        open={confirm}
        title="Sign out?"
        message="You’ll need to log in again to get back to your account."
        confirmLabel="Sign out"
        onCancel={() => setConfirm(false)}
        onConfirm={async () => {
          setConfirm(false);
          await signOut(qc);
          router.replace('/');
        }}
      />
    </div>
  );
}

/**
 * Student identity + exit. A parent-opened profile has the "Parent area" switch, which asks for
 * the parent password so students can't reach parent settings or billing.
 */
export function StudentAccount() {
  return <ParentStudentAccount />;
}

function ParentStudentAccount() {
  const student = useSession((s) => s.student);
  const exitStudent = useSession((s) => s.exitStudent);
  const parentEmail = useSession((s) => s.me?.user.email);
  const session = useSession((s) => s.session);
  // Google-only parents have no password; they re-verify with Google instead.
  const usePassword = !!parentEmail && (hasPasswordLogin(session) || !hasGoogleLogin(session));
  const useGoogle = !!parentEmail && hasGoogleLogin(session);
  const router = useRouter();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  if (!student) return null;

  const leave = async () => {
    setBusy(true);
    setError(null);
    const ok = usePassword ? await verifyParentPassword(password) : !parentEmail;
    setBusy(false);
    if (!ok) {
      setError('That password isn’t right.');
      return;
    }
    setOpen(false);
    setPassword('');
    exitStudent();
    qc.removeQueries({ queryKey: ['student'] });
    router.replace(parentEmail ? '/parent' : '/login');
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <StudentAvatar avatar={student.student.avatar} size={40} />
        <div className="min-w-0">
          <p className="truncate font-bold">{student.student.displayName}</p>
          <p className="text-xs text-muted">
            {gradeName(student.student.grade.level, student.student.country.gradeLabel)}
          </p>
        </div>
      </div>
      <Button
        variant="ghost"
        size="sm"
        icon={Lock}
        className="self-start"
        onClick={() => setOpen(true)}
      >
        Parent area
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Parent area"
        actions={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            {usePassword || !parentEmail ? (
              <Button loading={busy} disabled={usePassword && !password} onClick={leave}>
                Continue
              </Button>
            ) : null}
          </>
        }
      >
        <p className="text-ink-secondary">
          {usePassword
            ? `Enter the parent account password to leave ${student.student.displayName}’s profile.`
            : useGoogle
              ? `Sign in with the parent’s Google account to leave ${student.student.displayName}’s profile.`
              : `Leave ${student.student.displayName}’s profile?`}
        </p>
        {useGoogle && !usePassword ? (
          <div className="flex flex-col gap-2">
            <GoogleButton
              text="continue_with"
              loginHint={parentEmail}
              onCredential={async ({ token, nonce }) => {
                setError(null);
                const ok = await verifyParentWithGoogle(token, nonce);
                if (!ok) {
                  // A failed check may have signed everyone out (different account).
                  if (!useSession.getState().session) {
                    setOpen(false);
                    router.replace('/login');
                    return;
                  }
                  throw new Error('Use the parent’s Google account to continue.');
                }
                setOpen(false);
                exitStudent();
                qc.removeQueries({ queryKey: ['student'] });
                router.replace('/parent');
              }}
              onError={(e) =>
                setError(e instanceof Error ? e.message : 'Something went wrong. Try again.')
              }
            />
            {error ? <p className="text-sm font-bold text-danger">{error}</p> : null}
          </div>
        ) : null}
        {usePassword ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void leave();
            }}
          >
            <TextField
              label="Parent password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={error ?? undefined}
              autoFocus
            />
          </form>
        ) : null}
      </Dialog>
    </div>
  );
}
