import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Section } from '@/components/marketing/section';
import { LoadingState } from '@/components/ui';
import { brand } from '@/lib/config';
import { InviteScreen } from '@/features/auth-ui/invite-screen';

/** Loaded in the browser from the token in the URL, so navigation isn't validated as instant. */
export const instant = false;

export const metadata: Metadata = {
  title: `You’re invited to ${brand.productName}`,
  robots: { index: false, follow: false },
};

/**
 * /invite/<token>: a team admin invited this address to create a parent account.
 * In the public layout (like /pay/<token>): the auth layout reads the pathname above any
 * Suspense boundary, which can't be prerendered for a dynamic segment.
 */
export default function InvitePage() {
  return (
    <Section>
      <Suspense fallback={<LoadingState />}>
        <div className="mx-auto w-full max-w-md">
          <InviteScreen />
        </div>
      </Suspense>
    </Section>
  );
}
