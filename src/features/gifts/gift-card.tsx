import type { CSSProperties } from 'react';
import { giftLengthLabel, giftThemeStyle, GIFT_THEME_STYLE } from '@/shared/billing/gift';
import { brand } from '@/lib/config';
import { cn } from '@/lib/cn';
import styles from './gifts.module.css';

/** Card designs (shared with the gift emails). */
export const GIFT_THEME_META = GIFT_THEME_STYLE;
export const themeMeta = giftThemeStyle;

/**
 * The gift as a card: themed gradient, a ribbon with a bow, the plan and length, and who it is
 * from and for. Purely presentational; the same design appears in the gift email.
 */
export function GiftCard({
  theme,
  planName,
  months,
  to,
  from,
  size = 'md',
  float = false,
  className,
  style,
}: {
  theme: string;
  planName: string;
  months: number;
  to?: string | null;
  from?: string | null;
  /** `xs`: a swatch (no words), for pickers and lists. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Gentle hover-in-the-air motion (hero illustrations). */
  float?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const t = themeMeta(theme);
  const big = size === 'lg';
  const small = size === 'sm' || size === 'xs';
  return (
    <div
      className={cn(
        'relative isolate aspect-[1.58] w-full overflow-hidden select-none',
        small ? 'rounded-2xl' : 'rounded-[1.6rem]',
        'shadow-[0_18px_40px_-12px_rgb(20_26_51/0.35)]',
        float && styles.float,
        className,
      )}
      style={{
        background: `linear-gradient(135deg, ${t.from} 0%, ${t.to} 100%)`,
        color: t.ink,
        ...style,
      }}
      role="img"
      aria-label={`Gift card: ${brand.productName} ${planName} for ${giftLengthLabel(months)}${to ? `, for ${to}` : ''}${from ? `, from ${from}` : ''}`}
    >
      {/* Soft light and dots for depth */}
      <div
        aria-hidden
        className="absolute -top-1/3 -left-1/4 size-[80%] rounded-full opacity-25 blur-2xl"
        style={{ background: '#ffffff' }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage: `radial-gradient(${t.ink} 1.2px, transparent 1.2px)`,
          backgroundSize: small ? '14px 14px' : '18px 18px',
        }}
      />
      {/* Ribbon */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-[22%] w-[9%] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)]"
        style={{ background: t.ribbon, opacity: 0.92 }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-[58%] h-[13%] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)]"
        style={{ background: t.ribbon, opacity: 0.92 }}
      />
      <span
        aria-hidden
        className={cn(
          'absolute right-[26.5%] top-[64.5%] translate-x-1/2 -translate-y-1/2 drop-shadow-md',
          small ? 'text-3xl' : big ? 'text-6xl' : 'text-5xl',
        )}
      >
        🎀
      </span>
      {/* Sparkles */}
      <span aria-hidden className={cn('absolute top-[12%] right-[8%] text-lg', styles.twinkle)}>
        ✦
      </span>
      <span
        aria-hidden
        className={cn('absolute top-[34%] right-[42%] text-xs', styles.twinkle)}
        style={{ animationDelay: '0.8s' }}
      >
        ✦
      </span>

      {size === 'xs' ? (
        <span aria-hidden className="absolute bottom-[14%] left-[12%] text-3xl drop-shadow-sm">
          {t.emoji}
        </span>
      ) : (
        <div
          className={cn(
            'relative flex h-full flex-col justify-between',
            small ? 'p-3.5' : big ? 'p-7 sm:p-8' : 'p-5 sm:p-6',
          )}
        >
          <div className="flex items-start justify-between gap-3 pr-[30%]">
            <div className="flex flex-col">
              <span
                className={cn(
                  'font-extrabold tracking-[0.18em] uppercase opacity-85',
                  small ? 'text-[9px]' : 'text-[11px] sm:text-xs',
                )}
              >
                {brand.productName} gift
              </span>
              <span
                className={cn(
                  'leading-tight font-extrabold tracking-tight',
                  small ? 'text-lg' : big ? 'text-4xl sm:text-[2.6rem]' : 'text-3xl',
                )}
              >
                {planName}
              </span>
              <span className={cn('font-bold opacity-90', small ? 'text-xs' : 'text-base')}>
                {giftLengthLabel(months)} of SAT prep
              </span>
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 pr-[34%]">
            <span aria-hidden className={cn(small ? 'text-2xl' : big ? 'text-5xl' : 'text-4xl')}>
              {t.emoji}
            </span>
            {to || from ? (
              <div
                className={cn(
                  'flex min-w-0 flex-col text-right font-bold',
                  small ? 'text-[10px]' : 'text-sm',
                )}
              >
                {to ? <span className="truncate">For {to}</span> : null}
                {from ? <span className="truncate opacity-85">From {from}</span> : null}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

/** Three cards fanned out (homepage, dashboard). Decorative. */
export function GiftCardFan({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('relative mx-auto aspect-[1.35] w-full max-w-md', className)}>
      <div className="absolute top-[6%] left-0 w-[72%] -rotate-[10deg]">
        <GiftCard theme="books" planName="Family" months={6} size="sm" />
      </div>
      <div className="absolute top-0 right-0 w-[72%] rotate-[8deg]">
        <GiftCard theme="rocket" planName="Premium" months={3} size="sm" />
      </div>
      <div className="absolute right-[12%] bottom-0 left-[12%]">
        <GiftCard theme="medal" planName="Premium" months={12} to="Tara" float />
      </div>
    </div>
  );
}
