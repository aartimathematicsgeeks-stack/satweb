import Link from 'next/link';
import { CookiePreferencesLink } from './google-tag-manager';
import { Logo } from '@/components/brand/logo';
import { brand } from '@/lib/config';
import { SAT_TRADEMARK_NOTE } from './independence-note';
import { FOOTER_GROUPS } from './nav-links';

export function SiteFooter() {
  return (
    <footer className="bg-night text-white/80 print:hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-8 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-4">
          <Link href="/" aria-label={`${brand.productName} home`} className="self-start rounded-xl">
            <Logo size={48} tone="dark" wordmarkClassName="text-[30px]" />
          </Link>
          <p className="max-w-xs text-lg font-semibold text-white/90">{brand.tagline}</p>
          <p className="text-sm">
            Questions?{' '}
            <a
              className="font-bold text-white underline-offset-4 hover:underline"
              href={`mailto:${brand.supportEmail}`}
            >
              {brand.supportEmail}
            </a>
          </p>
        </div>
        {FOOTER_GROUPS.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h2 className="text-xs font-bold tracking-[0.18em] text-white/50 uppercase">
              {g.title}
            </h2>
            <ul className="mt-3 flex flex-col gap-1">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-9 items-center text-sm font-semibold text-white/80 hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-white/55 sm:px-8">
          <p>
            {brand.productName} is an independent practice platform. {SAT_TRADEMARK_NOTE}
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              © {brand.productName}
              {brand.companyName === brand.productName ? '' : `, a product of ${brand.companyName}`}
              . All rights reserved.
            </span>
            <CookiePreferencesLink className="cursor-pointer font-semibold hover:text-white" />
          </p>
        </div>
      </div>
    </footer>
  );
}
