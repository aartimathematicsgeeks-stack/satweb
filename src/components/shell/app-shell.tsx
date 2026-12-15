'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, Search, X, type LucideIcon } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { Logo } from '@/components/brand/logo';
import { brand } from '@/lib/config';
import { cn } from '@/lib/cn';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Exact match only (index routes). */
  exact?: boolean;
  badge?: number;
  /** Sidebar category; items without one sit above the categories. */
  group?: string;
}

export function isActive(pathname: string, item: NavItem): boolean {
  return item.exact
    ? pathname === item.href
    : pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function BrandMark({
  compact,
  href = '/',
  large,
}: {
  compact?: boolean;
  href?: string;
  /** The bigger lockup of the public site header. */
  large?: boolean;
}) {
  return (
    <Link
      href={href}
      className="flex items-center rounded-xl"
      aria-label={`${brand.productName} home`}
    >
      <Logo
        size={large ? 48 : 36}
        compact={compact}
        wordmarkClassName={large ? 'text-[28px]' : 'text-[22px]'}
      />
    </Link>
  );
}

function NavLink({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex min-h-11 items-center gap-3 rounded-xl px-3 font-bold transition-colors',
        active ? 'bg-primary-soft text-primary' : 'text-ink-secondary hover:bg-surface-muted',
      )}
    >
      <Icon className="size-5 shrink-0" aria-hidden />
      <span className="flex-1">{item.label}</span>
      {item.badge ? (
        <span className="min-w-5 rounded-full bg-danger px-1.5 text-center text-xs leading-5 text-white">
          {item.badge}
        </span>
      ) : null}
    </Link>
  );
}

interface Section {
  group: string | null;
  items: NavItem[];
}

function sectionsOf(items: NavItem[]): Section[] {
  const out: Section[] = [];
  for (const item of items) {
    const group = item.group ?? null;
    const last = out.find((s) => s.group === group);
    if (last) last.items.push(item);
    else out.push({ group, items: [item] });
  }
  // Uncategorised items (e.g. the dashboard) always come first.
  return [...out.filter((s) => !s.group), ...out.filter((s) => s.group)];
}

/**
 * The list of links in the sidebar and drawer. With categories, each one is a collapsible
 * section, closed by default except the one holding the current page. With `searchable`, a
 * filter box above narrows the list to matching items (by label or category).
 */
function NavList({
  items,
  pathname,
  searchable,
  label,
  onNavigate,
}: {
  items: NavItem[];
  pathname: string;
  searchable?: boolean;
  label: string;
  onNavigate?: () => void;
}) {
  const sections = useMemo(() => sectionsOf(items), [items]);
  const activeGroup = items.find((i) => isActive(pathname, i))?.group ?? null;
  const [open, setOpen] = useState<Set<string>>(() => new Set(activeGroup ? [activeGroup] : []));
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const baseId = useId();

  // Navigating into another category opens it, so the current page is always visible
  // (state adjusted during render rather than in an effect).
  const [seenGroup, setSeenGroup] = useState(activeGroup);
  if (activeGroup !== seenGroup) {
    setSeenGroup(activeGroup);
    if (activeGroup && !open.has(activeGroup)) setOpen(new Set(open).add(activeGroup));
  }

  // "/" jumps to the menu search from anywhere outside a text field.
  useEffect(() => {
    if (!searchable) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (!input.current || input.current.offsetParent === null) return;
      e.preventDefault();
      input.current.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchable]);

  const q = query.trim().toLowerCase();
  const matches = q
    ? items.filter(
        (i) => i.label.toLowerCase().includes(q) || (i.group?.toLowerCase().includes(q) ?? false),
      )
    : null;

  const toggle = (group: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });

  const link = (item: NavItem) => (
    <NavLink
      key={item.href}
      item={item}
      active={isActive(pathname, item)}
      onNavigate={() => {
        setQuery('');
        onNavigate?.();
      }}
    />
  );

  return (
    <>
      {searchable ? (
        <div className="relative mt-6 px-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            ref={input}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setQuery('');
              if (e.key === 'Enter' && matches?.[0]) {
                e.preventDefault();
                (
                  e.currentTarget
                    .closest('[data-nav-root]')
                    ?.querySelector('nav a') as HTMLAnchorElement | null
                )?.click();
              }
            }}
            placeholder="Search menu"
            aria-label="Search menu"
            className="h-10 w-full rounded-xl border border-border bg-surface-muted pr-8 pl-9 text-sm font-semibold placeholder:font-normal placeholder:text-muted focus:border-primary focus:bg-surface focus:outline-none"
          />
          {query ? null : (
            <kbd
              className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-border px-1.5 text-[11px] text-muted lg:block"
              aria-hidden
            >
              /
            </kbd>
          )}
        </div>
      ) : null}
      <nav
        aria-label={label}
        className={cn('flex flex-1 flex-col gap-1 overflow-y-auto', searchable ? 'mt-3' : 'mt-6')}
      >
        {matches ? (
          matches.length ? (
            matches.map((item) => (
              <div key={item.href}>
                {link(item)}
                {item.group ? (
                  <p className="-mt-1 pb-1 pl-11 text-[11px] text-muted">{item.group}</p>
                ) : null}
              </div>
            ))
          ) : (
            <p className="px-3 py-4 text-sm text-muted">No menu items match “{query.trim()}”.</p>
          )
        ) : (
          sections.map((section) => {
            if (!section.group) return section.items.map(link);
            const group = section.group;
            const expanded = open.has(group);
            const id = `${baseId}-${group}`;
            const badge = section.items.reduce((n, i) => n + (i.badge ?? 0), 0);
            const holdsActive = group === activeGroup;
            return (
              <div key={group} className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => toggle(group)}
                  aria-expanded={expanded}
                  aria-controls={id}
                  className={cn(
                    'mt-2 flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3 text-xs font-bold tracking-widest uppercase hover:bg-surface-muted',
                    holdsActive && !expanded ? 'text-primary' : 'text-muted',
                  )}
                >
                  <span className="flex-1 text-left">{group}</span>
                  {badge && !expanded ? (
                    <span className="min-w-5 rounded-full bg-danger px-1.5 text-center text-xs leading-5 tracking-normal text-white">
                      {badge}
                    </span>
                  ) : null}
                  <ChevronDown
                    className={cn('size-4 shrink-0 transition-transform', expanded && 'rotate-180')}
                    aria-hidden
                  />
                </button>
                {expanded ? (
                  <div id={id} className="flex flex-col gap-1">
                    {section.items.map(link)}
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </nav>
    </>
  );
}

export interface AppShellProps {
  items: NavItem[];
  /** Mobile navigation: bottom tabs (student/parent) or a drawer (admin). */
  mobileNav: 'tabs' | 'drawer';
  /** Identity / sign-out area at the bottom of the sidebar and drawer. */
  account?: ReactNode;
  /** Small label under the brand, e.g. "Parent" or "Content studio". */
  areaLabel?: string;
  homeHref: string;
  /** Hide all chrome (e.g. the full-screen exam player). */
  immersive?: boolean;
  /**
   * Focus mode: no sidebar on laptops and desktops, so a task (a practice set) gets the whole
   * screen. The page provides its own way back. Phones keep their top bar and tabs.
   */
  focus?: boolean;
  /** Show a filter box above the navigation (long menus, e.g. admin). */
  searchable?: boolean;
  children: ReactNode;
}

/**
 * Responsive application frame: ≥1024px sidebar; below that a top bar with
 * bottom tabs (first 5 items) or a drawer, plus a drawer for remaining items.
 */
export function AppShell({
  items,
  mobileNav,
  account,
  areaLabel,
  homeHref,
  immersive,
  focus,
  searchable,
  children,
}: AppShellProps) {
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);

  if (immersive) return <div className="min-h-dvh bg-background">{children}</div>;

  const tabs = mobileNav === 'tabs' ? items.slice(0, 5) : [];
  const drawerItems = mobileNav === 'tabs' ? items.slice(5) : items;

  return (
    <div className="flex min-h-dvh bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-surface focus:p-3"
      >
        Skip to content
      </a>
      <aside
        className={cn(
          'sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-surface px-3 py-6',
          !focus && 'lg:flex',
        )}
      >
        <div className="px-2">
          <BrandMark href={homeHref} />
          {areaLabel ? (
            <p className="mt-2 text-xs font-bold tracking-widest text-muted uppercase">
              {areaLabel}
            </p>
          ) : null}
        </div>
        <div data-nav-root className="flex min-h-0 flex-1 flex-col">
          <NavList items={items} pathname={pathname} searchable={searchable} label="Main" />
        </div>
        {account ? <div className="mt-4 border-t border-border px-2 pt-4">{account}</div> : null}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface/95 px-4 backdrop-blur lg:hidden">
          <BrandMark href={homeHref} />
          {drawerItems.length || account ? (
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              aria-expanded={drawer}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-surface-muted"
            >
              <Menu className="size-6" />
            </button>
          ) : null}
        </header>
        <main id="main" className={cn('flex-1', tabs.length && 'pb-20 lg:pb-0')}>
          {children}
        </main>
        {tabs.length ? (
          <nav
            aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-30 flex border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
          >
            {tabs.map((item) => {
              const active = isActive(pathname, item);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className="flex min-h-16 flex-1 flex-col items-center justify-center gap-0.5"
                >
                  <span
                    className={cn('relative rounded-full px-3 py-0.5', active && 'bg-primary-soft')}
                  >
                    <Icon
                      className={cn('size-[22px]', active ? 'text-primary' : 'text-muted')}
                      aria-hidden
                    />
                    {item.badge ? (
                      <span className="absolute -top-1 right-0 size-2 rounded-full bg-danger" />
                    ) : null}
                  </span>
                  <span
                    className={cn('text-[11px] font-bold', active ? 'text-primary' : 'text-muted')}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        ) : null}
      </div>

      {drawer ? (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-ink/45"
            onClick={() => setDrawer(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[82%] max-w-80 flex-col bg-surface p-4">
            <div className="flex items-center justify-between">
              <BrandMark href={homeHref} />
              <button
                type="button"
                onClick={() => setDrawer(false)}
                aria-label="Close menu"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-surface-muted"
              >
                <X className="size-6" />
              </button>
            </div>
            <div data-nav-root className="flex min-h-0 flex-1 flex-col">
              <NavList
                items={drawerItems}
                pathname={pathname}
                searchable={searchable}
                label="More"
                onNavigate={() => setDrawer(false)}
              />
            </div>
            {account ? <div className="border-t border-border pt-4">{account}</div> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
