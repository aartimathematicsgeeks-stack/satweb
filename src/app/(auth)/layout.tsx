'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { AnalyticsConsent, CookiePreferencesLink } from '@/components/marketing/google-tag-manager';
import { BrandMark } from '@/components/shell/app-shell';
import { LoadingState } from '@/components/ui';
import { useAuthFlow } from '@/features/auth-ui/flow';
import { authRedirect } from '@/features/auth-ui/redirect';
import { brand } from '@/lib/config';
import { useMode, useSession } from '@/store/session';

/**
 * Sign-in/up, password recovery and onboarding. Signed-in users are routed to their home;
 * onboarding stays reachable for accounts that still need it (see `authRedirect`).
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  const ready = useSession((s) => s.ready);
  const consentRenewalRequired = useSession((s) => !!s.me?.consentRenewalRequired);
  const busy = useAuthFlow((s) => s.busy);
  const mode = useMode();
  const pathname = usePathname();
  const router = useRouter();
  const target = authRedirect({ mode, pathname, consentRenewalRequired, busy });
  useEffect(() => {
    if (ready && target) router.replace(target);
  }, [ready, target, router]);

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-5 sm:px-8">
        <BrandMark />
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-sm font-bold text-muted hover:text-ink"
        >
          Back to site
        </Link>
      </header>
      <main id="main" className="flex flex-1 justify-center px-4 pt-4 pb-16 sm:px-8 sm:pt-8">
        <div className="w-full max-w-md">{!ready || target ? <LoadingState /> : children}</div>
      </main>
      <footer className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-4 pb-8 text-xs text-muted">
        <span>© {brand.companyName}</span>
        <Link href="/terms" className="hover:text-ink">
          Terms
        </Link>
        <Link href="/privacy" className="hover:text-ink">
          Privacy
        </Link>
        <a href={`mailto:${brand.supportEmail}`} className="hover:text-ink">
          Help
        </a>
        <CookiePreferencesLink className="cursor-pointer hover:text-ink" />
      </footer>
      <AnalyticsConsent />
    </div>
  );
}
