'use client';

import { ArrowLeft, Home } from 'lucide-react';
import { ButtonLink } from '@/components/ui';
import { homeFor, useMode, useSession } from '@/store/session';

/**
 * The 404 page's buttons: signed-in children and parents go back to their own home (the child
 * never lands on marketing pages), everyone else to the home page.
 */
export function NotFoundActions() {
  const ready = useSession((s) => s.ready);
  const mode = useMode();
  const signedIn = ready && mode !== 'guest';
  const label =
    mode === 'student'
      ? 'Back to my learning'
      : mode === 'parent'
        ? 'Back to your dashboard'
        : 'Back to my dashboard';
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {signedIn ? (
        <ButtonLink href={homeFor(mode)} size="lg" icon={ArrowLeft}>
          {label}
        </ButtonLink>
      ) : (
        <ButtonLink href="/" size="lg" icon={Home}>
          Go to the home page
        </ButtonLink>
      )}
    </div>
  );
}

/** Links for visitors who aren't signed in (hidden for children, who stay in their own area). */
export function NotFoundSuggestions({ children }: { children: React.ReactNode }) {
  const mode = useMode();
  if (mode === 'student') return null;
  return <>{children}</>;
}
