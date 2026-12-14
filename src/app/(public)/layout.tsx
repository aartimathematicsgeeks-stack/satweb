import type { ReactNode } from 'react';
import { AnalyticsConsent } from '@/components/marketing/google-tag-manager';
import { SiteFooter } from '@/components/marketing/site-footer';
import { OfferBar } from '@/components/marketing/offer-bar';
import { SiteHeader } from '@/components/marketing/site-header';
import { getFeaturedOffer } from '@/features/public/data';
import { paymentsEnabled } from '@/shared/constants';

/** Public marketing site frame: the featured offer (if any), header, content, footer. */
export default async function PublicLayout({ children }: { children: ReactNode }) {
  const offer = paymentsEnabled() ? await getFeaturedOffer() : null;
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-surface focus:p-3 focus:font-bold"
      >
        Skip to content
      </a>
      {offer ? <OfferBar offer={offer} /> : null}
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <AnalyticsConsent />
    </div>
  );
}
