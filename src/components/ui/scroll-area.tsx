'use client';

import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * On laptops and desktops (≥1024px), a region that scrolls on its own when its content is taller
 * than the space it has, and says so: a soft fade and a "More below" pill appear while there is
 * more to see (macOS hides scrollbars, so a cut-off explanation is easy to miss). On phones it is
 * a plain block and the page scrolls as usual.
 */
export function ScrollArea({
  children,
  className,
  innerClassName,
  label,
  fade = 'surface',
}: {
  children: ReactNode;
  /** Classes for the outer, non-scrolling frame (size, border, background). */
  className?: string;
  /** Classes for the scrolling content box (padding, gaps). */
  innerClassName?: string;
  /** Accessible name for the scrolling region, so keyboard users can focus and scroll it. */
  label?: string;
  /** The colour behind the content, for the fade: a white card or the page background. */
  fade?: 'surface' | 'background';
}) {
  const box = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => setMore(el.scrollHeight - el.clientHeight - el.scrollTop > 8);
    update();
    // Older browsers (and test DOMs) without ResizeObserver: the cue follows scrolling and edits.
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    ro?.observe(el);
    for (const child of Array.from(el.children)) ro?.observe(child);
    const mo = new MutationObserver(update);
    mo.observe(el, { childList: true, subtree: true, characterData: true });
    el.addEventListener('scroll', update, { passive: true });
    return () => {
      ro?.disconnect();
      mo.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, []);

  return (
    <div className={cn('relative flex flex-col lg:min-h-0', className)}>
      <div
        ref={box}
        // Focusable only for its scrolling (keyboard users); a no-op when nothing overflows.
        tabIndex={more ? 0 : undefined}
        role={label ? 'region' : undefined}
        aria-label={label}
        className={cn(
          'focus-visible:outline-2 focus-visible:outline-primary lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain',
          innerClassName,
        )}
      >
        {children}
      </div>
      {more ? (
        <div
          className={cn(
            'pointer-events-none absolute inset-x-0 bottom-0 hidden h-16 items-end justify-center rounded-b-[inherit] bg-gradient-to-t to-transparent pb-2 lg:flex',
            fade === 'surface' ? 'from-surface' : 'from-background',
          )}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            onClick={() =>
              box.current?.scrollBy({ top: box.current.clientHeight * 0.8, behavior: 'smooth' })
            }
            className="pointer-events-auto inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-xs font-bold text-ink-secondary shadow-sm hover:text-primary"
          >
            More below <ChevronDown className="size-3.5" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
