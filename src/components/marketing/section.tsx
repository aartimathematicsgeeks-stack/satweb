import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** A full-width marketing band with a centred content column. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = 'plain',
  className,
  align = 'left',
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  tone?: 'plain' | 'surface' | 'tint' | 'night';
  className?: string;
  align?: 'left' | 'center';
}) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn(
        tone === 'surface' && 'bg-surface',
        tone === 'tint' && 'bg-primary-soft/60',
        tone === 'night' && 'bg-night text-white',
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-8 sm:py-20">
        {title || eyebrow || intro ? (
          <div
            className={cn(
              'flex max-w-2xl flex-col gap-3',
              align === 'center' && 'mx-auto items-center text-center',
            )}
          >
            {eyebrow ? (
              <p
                className={cn(
                  'w-fit rounded-full border px-3 py-1 text-xs font-bold tracking-[0.16em] uppercase',
                  tone === 'night'
                    ? 'border-amber-300/30 bg-amber-300/10 text-amber-300'
                    : 'border-primary-border bg-primary-soft text-primary',
                )}
              >
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2
                id={headingId}
                className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.1]"
              >
                {title}
              </h2>
            ) : null}
            {intro ? (
              <div
                className={cn('text-lg', tone === 'night' ? 'text-white/75' : 'text-ink-secondary')}
              >
                {intro}
              </div>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/** Page-top header for inner marketing pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  /** Rendered above the eyebrow (e.g. <Breadcrumbs>). */
  breadcrumbs?: ReactNode;
}) {
  return (
    <div className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-14 sm:px-8 sm:py-20">
        {breadcrumbs}
        {eyebrow ? (
          <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight text-balance sm:text-6xl sm:leading-[1.05]">
          {title}
        </h1>
        {intro ? <div className="max-w-2xl text-lg text-ink-secondary">{intro}</div> : null}
        {children}
      </div>
    </div>
  );
}

/** Soft-tinted emoji square used instead of stock imagery. */
export function EmojiTile({
  emoji,
  label,
  tone = 'primary',
  size = 'md',
}: {
  emoji: string;
  label?: string;
  tone?: 'primary' | 'success' | 'warning' | 'info' | 'grape' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}) {
  const tones = {
    primary: 'bg-primary-soft',
    success: 'bg-success-soft',
    warning: 'bg-warning-soft',
    info: 'bg-info-soft',
    grape: 'bg-grape-soft',
    danger: 'bg-danger-soft',
  };
  const sizes = {
    sm: 'size-10 text-xl rounded-xl',
    md: 'size-14 text-3xl rounded-2xl',
    lg: 'size-20 text-5xl rounded-3xl',
  };
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('inline-flex shrink-0 items-center justify-center', tones[tone], sizes[size])}
    >
      {emoji}
    </span>
  );
}

/** Simple icon/emoji + title + text card. */
export function FeatureCard({
  emoji,
  tone,
  title,
  children,
}: {
  emoji: string;
  tone?: 'primary' | 'success' | 'warning' | 'info' | 'grape' | 'danger';
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-6 shadow-card">
      <EmojiTile emoji={emoji} tone={tone} />
      <h3 className="text-lg font-extrabold">{title}</h3>
      <div className="text-ink-secondary">{children}</div>
    </div>
  );
}
