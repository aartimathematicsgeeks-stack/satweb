import { cn } from '@/lib/cn';
import { brand } from '@/lib/config';

/**
 * The SATGenius lockup, built like the Mathematics Geeks main site's (mathematicsgeek.com): the
 * round badge, the product name in the cyan→amber gradient, and a small line under it naming the
 * company ("by Mathematics Geeks"), where the main site says "Merit Score Expert".
 */
export function LogoMark({
  size = 36,
  className,
  title,
}: {
  size?: number;
  className?: string;
  title?: string;
}) {
  return (
    // The badge sits on a white disc, as in the main site's header. A plain <img>: it is a fixed
    // small asset that also renders in print views.
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgb(17_24_39/0.10)] ring-1 ring-border',
        className,
      )}
      style={{ width: size, height: size }}
    >
      <img
        src="/brand/badge.png"
        width={Math.round(size * 0.82)}
        height={Math.round(size * 0.82 * (476 / 524))}
        alt={title ?? ''}
        aria-hidden={title ? undefined : true}
        className="object-contain"
      />
    </span>
  );
}

/** Gradient product name with the "by <company>" line underneath. */
export function Wordmark({
  className,
  tone = 'light',
  byline = true,
}: {
  className?: string;
  /** `dark` for night backgrounds (brighter gradient stops). */
  tone?: 'light' | 'dark';
  byline?: boolean;
}) {
  const showByline = byline && brand.companyName !== brand.productName;
  return (
    <span className={cn('inline-flex flex-col leading-none', className)}>
      <span
        className={cn(
          'font-extrabold tracking-tight whitespace-nowrap',
          tone === 'dark'
            ? 'bg-[linear-gradient(90deg,#67e8f9,#fbbf24)] bg-clip-text text-transparent'
            : 'text-gradient-brand',
        )}
      >
        {brand.productName}
      </span>
      {showByline ? (
        <span
          className={cn(
            'mt-1 text-[0.46em] font-semibold tracking-wide whitespace-nowrap',
            tone === 'dark' ? 'text-white/60' : 'text-muted',
          )}
        >
          by{' '}
          <span className={cn('font-bold', tone === 'dark' ? 'text-amber-300' : 'text-accent-ink')}>
            {brand.companyName}
          </span>
        </span>
      ) : null}
    </span>
  );
}

/** Badge + wordmark lockup. */
export function Logo({
  size = 36,
  compact,
  className,
  wordmarkClassName,
  tone = 'light',
}: {
  size?: number;
  compact?: boolean;
  className?: string;
  wordmarkClassName?: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark size={size} />
      {!compact ? <Wordmark tone={tone} className={cn('text-[22px]', wordmarkClassName)} /> : null}
    </span>
  );
}
