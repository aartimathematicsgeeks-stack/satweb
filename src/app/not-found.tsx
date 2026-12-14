import type { Metadata } from 'next';
import Link from 'next/link';
import { NotFoundActions, NotFoundSuggestions } from '@/components/not-found-actions';
import { paymentsEnabled } from '@/shared/constants';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

const PLACES = [
  { emoji: '→', href: '/free-assessment', label: 'Free SAT diagnostic' },
  { emoji: '→', href: '/digital-sat', label: 'The Digital SAT, explained' },
  { emoji: '→', href: '/how-it-works', label: 'How it works' },
  ...(paymentsEnabled() ? [{ emoji: '→', href: '/pricing', label: 'Pricing' }] : []),
];

/**
 * 404: calm for students (who may land here from the learning app) and useful for parents.
 * A tiny puzzle keeps the moment light; answers sit behind a <details>.
 */
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-2xl flex-col items-center justify-center gap-8 px-4 py-16 text-center">
      <p
        aria-hidden
        className="flex items-center gap-2 text-7xl font-extrabold tracking-tight text-primary sm:text-8xl"
      >
        4
        <span className="flex size-20 items-center justify-center rounded-full bg-primary-soft text-5xl sm:size-24 sm:text-6xl">
          0
        </span>
        4
      </p>

      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
          This page doesn’t exist
        </h1>
        <p className="text-lg text-ink-secondary">
          The link may be old, or the address may have a typo. Even strong test-takers misread a
          question now and then. Here’s the way back.
        </p>
      </div>

      <NotFoundActions />

      <div className="flex w-full flex-col gap-3 rounded-card border border-border bg-surface p-6 text-left shadow-card">
        <p className="flex items-center gap-2 font-extrabold">A quick one while you’re here</p>
        <p className="text-ink-secondary">
          <strong className="text-ink">404</strong> reads the same forwards and backwards. Can you
          think of another three-digit number that does?
        </p>
        <details className="group">
          <summary className="cursor-pointer font-bold text-primary hover:underline">
            Show some answers
          </summary>
          <p className="mt-2 text-ink-secondary">
            121, 252, 333 and 909 all work, and there are 90 of them in total: 9 choices for the
            first digit times 10 for the middle one. Numbers like these are called{' '}
            <strong className="text-ink">palindromes</strong>.
          </p>
        </details>
      </div>

      <NotFoundSuggestions>
        <nav aria-label="Popular pages" className="flex w-full flex-col gap-3">
          <p className="text-sm font-bold text-muted">Or try one of these</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {PLACES.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="flex min-h-14 items-center gap-3 rounded-card border border-border bg-surface px-4 font-bold hover:border-primary-border hover:text-primary"
                >
                  <span aria-hidden className="text-xl">
                    {p.emoji}
                  </span>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </NotFoundSuggestions>
    </main>
  );
}
