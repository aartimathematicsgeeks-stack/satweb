'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { HeaderActions } from './header-actions';
import type { SiteLink } from './nav-links';

/** Disclosure menu for small screens. `footer` shows under the links (e.g. the main-site pill). */
export function MobileMenu({ links, footer }: { links: SiteLink[]; footer?: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-surface-muted"
      >
        {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
      </button>
      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-border bg-background px-4 pt-2 pb-6 shadow-raised"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center rounded-xl px-3 font-display text-xl font-extrabold text-ink hover:bg-surface-muted"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            {footer ? <div className="mt-3 px-3">{footer}</div> : null}
          </nav>
          <div className="mt-4 border-t border-border pt-4" onClick={() => setOpen(false)}>
            <HeaderActions stacked />
          </div>
        </div>
      ) : null}
    </div>
  );
}
