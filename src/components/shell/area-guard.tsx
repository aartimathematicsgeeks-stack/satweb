'use client';

import { useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { LoadingState } from '@/components/ui';
import { homeFor, useMode, useSession, type AppMode } from '@/store/session';

/**
 * Client-side route guard for authenticated areas. (Authorization is enforced by the API;
 * this only routes people to the right place.)
 */
export function AreaGuard({ allow, children }: { allow: AppMode[]; children: ReactNode }) {
  const ready = useSession((s) => s.ready);
  const mode = useMode();
  const router = useRouter();
  const allowed = allow.includes(mode);
  useEffect(() => {
    if (ready && !allowed) router.replace(mode === 'guest' ? '/login' : homeFor(mode));
  }, [ready, allowed, mode, router]);
  if (!ready || !allowed) return <LoadingState />;
  return <>{children}</>;
}
