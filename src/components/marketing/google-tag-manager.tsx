'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { Button } from '@/components/ui';

/** Google Tag Manager container for the public marketing site. Unset: no GTM. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() ?? '';
/** Google Analytics 4 measurement ID (configured here directly, not inside GTM). Unset: no GA. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? '';
/** With no analytics IDs there is nothing to consent to: no tags and no banner. */
export const analyticsConfigured = Boolean(GTM_ID || GA_ID);

const STORAGE_KEY = 'satprep.cookieConsent';
const REOPEN_EVENT = 'satprep:cookie-preferences';
type Choice = 'granted' | 'denied';

function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

const CHANGE_EVENT = 'satprep:cookie-consent-changed';
let memoryChoice: Choice | null = null; // fallback when storage is blocked

function saveChoice(choice: Choice) {
  memoryChoice = choice;
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Private mode / blocked storage: the choice applies to this visit only.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

/** 'unknown' on the server and before hydration, so nothing flashes or loads early. */
function useConsent(): Choice | null | 'unknown' {
  return useSyncExternalStore(
    subscribe,
    () => readChoice() ?? memoryChoice,
    () => 'unknown',
  );
}

/** Opens the cookie banner again (used by the "Cookie preferences" footer link). */
export function openCookiePreferences() {
  window.dispatchEvent(new Event(REOPEN_EVENT));
}

/** True only on the production domain, so local and preview testing stays out of the data. */
function isProductionHost() {
  return /(^|\.)satprep\.app$/.test(window.location.hostname);
}

/** The banner is only useful where the tag can load; NEXT_PUBLIC_COOKIE_BANNER=1 shows it locally. */
function bannerEnabled() {
  return isProductionHost() || process.env.NEXT_PUBLIC_COOKIE_BANNER === '1';
}

/**
 * Small cookie banner + Google Tag Manager. GTM loads only after the visitor accepts analytics
 * cookies. Rendered on the public site and the sign-in/sign-up pages only, never in the student's
 * study area, the parent dashboard or admin (our privacy policy promises no tracking of students).
 */
export function AnalyticsConsent() {
  const choice = useConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(REOPEN_EVENT, reopen);
    return () => window.removeEventListener(REOPEN_EVENT, reopen);
  }, []);

  const open = analyticsConfigured && (choice === null || reopened) && bannerEnabled();
  const decide = (c: Choice) => {
    const before = choice;
    saveChoice(c);
    setReopened(false);
    // Withdrawing consent after GTM loaded: reload so the tag is gone from this page too.
    if (c === 'denied' && before === 'granted') window.location.reload();
  };

  const load = analyticsConfigured && choice === 'granted' && isProductionHost();
  if (!analyticsConfigured) return null;

  return (
    <>
      {load ? (
        <>
          {GTM_ID ? (
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,id){w.dataLayer=w.dataLayer||[];w.gtag=w.gtag||function(){w.dataLayer.push(arguments)};w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(id);d.head.appendChild(s);})(window,document,${JSON.stringify(GTM_ID)});`}
            </Script>
          ) : null}
          {GA_ID ? (
            <>
              <Script
                id="ga4-lib"
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
              />
              <Script id="ga4" strategy="afterInteractive">
                {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}
              </Script>
            </>
          ) : null}
        </>
      ) : null}
      {open ? (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie preferences"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-xl print:hidden flex-col gap-3 rounded-card border border-border bg-surface p-4 text-sm text-ink-secondary shadow-raised sm:flex-row sm:items-center sm:gap-4"
        >
          <p className="flex-1">
            We use optional analytics cookies to see how visitors find us. Never in your student’s
            study area.{' '}
            <Link href="/privacy" className="font-bold text-primary hover:underline">
              Privacy Policy
            </Link>
          </p>
          <div className="flex shrink-0 gap-2">
            <Button size="sm" variant="secondary" onClick={() => decide('denied')}>
              Decline
            </Button>
            <Button size="sm" onClick={() => decide('granted')}>
              Accept
            </Button>
          </div>
        </div>
      ) : null}
    </>
  );
}

/** Footer link that reopens the banner. Does nothing when no analytics is configured. */
export function CookiePreferencesLink({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={openCookiePreferences}>
      Cookie preferences
    </button>
  );
}
