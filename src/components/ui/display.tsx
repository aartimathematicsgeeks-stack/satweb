import {
  AlertCircle,
  CheckCircle2,
  CircleX,
  CloudOff,
  Info,
  Loader2,
  RefreshCw,
  Sparkles,
  X,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { AVATARS, type AvatarKey } from '@/shared/constants';
import { cn } from '@/lib/cn';
import { Button } from './button';

// ---------------------------------------------------------------------------- Card
const toneClass = {
  default: 'bg-surface border-border shadow-card',
  muted: 'bg-surface-muted border-transparent',
  primary: 'bg-primary-soft border-transparent',
  success: 'bg-success-soft border-transparent',
  warning: 'bg-warning-soft border-transparent',
  danger: 'bg-danger-soft border-transparent',
} as const;

export function Card({
  children,
  className,
  tone = 'default',
  as: As = 'div',
  ...rest
}: {
  children: ReactNode;
  className?: string;
  tone?: keyof typeof toneClass;
  as?: 'div' | 'section' | 'article' | 'li';
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <As className={cn('rounded-card border p-5', toneClass[tone], className)} {...rest}>
      {children}
    </As>
  );
}

/** A whole-card link with hover affordance. */
export function CardLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'block rounded-card border border-border bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:border-primary-border hover:shadow-raised',
        className,
      )}
    >
      {children}
    </Link>
  );
}

// ---------------------------------------------------------------------------- Badge
const badgeTone = {
  neutral: 'bg-surface-muted text-ink-secondary',
  primary: 'bg-primary-soft text-primary',
  success: 'bg-success-soft text-success-ink',
  warning: 'bg-warning-soft text-warning-ink',
  danger: 'bg-danger-soft text-danger-ink',
  info: 'bg-info-soft text-info-ink',
} as const;
export type BadgeTone = keyof typeof badgeTone;

export function Badge({
  children,
  tone = 'neutral',
  icon: Icon,
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide whitespace-nowrap',
        badgeTone[tone],
        className,
      )}
    >
      {Icon ? <Icon className="size-3.5" aria-hidden /> : null}
      {children}
    </span>
  );
}

// ---------------------------------------------------------------------------- Progress
export function ProgressBar({
  value,
  label,
  className,
  color = 'bg-primary',
  size = 'md',
}: {
  value: number;
  label: string;
  className?: string;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  const h = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn('w-full overflow-hidden rounded-full bg-surface-muted', h, className)}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-500', color)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 72,
  stroke = 8,
  color = 'var(--color-primary)',
  label,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  label: string;
  children?: ReactNode;
}) {
  const pct = Math.max(0, Math.min(1, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct * 100)}
      className="relative inline-flex shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="var(--color-surface-muted)"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------- States
export function Spinner({ className }: { className?: string }) {
  return <Loader2 className={cn('size-6 animate-spin text-primary', className)} aria-hidden />;
}

export function LoadingState({
  label = 'Loading…',
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('flex min-h-60 flex-col items-center justify-center gap-3 p-8', className)}
    >
      <Spinner className="size-8" />
      <span className="text-sm text-muted">{label}</span>
    </div>
  );
}

export function EmptyState({
  icon: Icon = Sparkles,
  title,
  message,
  action,
}: {
  icon?: LucideIcon;
  title: string;
  message?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex min-h-60 flex-col items-center justify-center gap-3 p-8 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-primary-soft">
        <Icon className="size-7 text-primary" aria-hidden />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      {message ? <p className="max-w-md text-muted">{message}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  error,
  onRetry,
  title = 'We couldn’t load this',
}: {
  error: unknown;
  onRetry?: () => void;
  title?: string;
}) {
  const message = error instanceof Error ? error.message : 'Something went wrong.';
  return (
    <div
      role="alert"
      className="flex min-h-60 flex-col items-center justify-center gap-3 p-8 text-center"
    >
      <div className="flex size-16 items-center justify-center rounded-full bg-danger-soft">
        <CloudOff className="size-7 text-danger" aria-hidden />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="max-w-md text-muted">{message}</p>
      {onRetry ? (
        <Button variant="secondary" icon={RefreshCw} onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}

const bannerTone = {
  info: { cls: 'bg-info-soft', Icon: Info, icon: 'text-info-ink' },
  success: { cls: 'bg-success-soft', Icon: CheckCircle2, icon: 'text-success-ink' },
  warning: { cls: 'bg-warning-soft', Icon: AlertCircle, icon: 'text-warning-ink' },
  danger: { cls: 'bg-danger-soft', Icon: CircleX, icon: 'text-danger-ink' },
} as const;

export function Banner({
  tone = 'info',
  title,
  children,
  action,
  onDismiss,
}: {
  tone?: keyof typeof bannerTone;
  title?: string;
  children?: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
}) {
  const t = bannerTone[tone];
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn('flex items-start gap-3 rounded-field p-4', t.cls)}
    >
      <t.Icon className={cn('mt-0.5 size-5 shrink-0', t.icon)} aria-hidden />
      <div className="flex-1 text-sm">
        {title ? <p className="font-bold text-ink">{title}</p> : null}
        {children ? <div className="text-ink-secondary">{children}</div> : null}
      </div>
      {action}
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className="cursor-pointer rounded-full p-1 text-muted hover:text-ink"
        >
          <X className="size-4" />
        </button>
      ) : null}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn('animate-pulse rounded-lg bg-border', className)} />;
}

// ---------------------------------------------------------------------------- Avatar & stats
export const AVATAR_EMOJI: Record<AvatarKey, string> = {
  fox: '🦊',
  owl: '🦉',
  panda: '🐼',
  tiger: '🐯',
  koala: '🐨',
  penguin: '🐧',
  rabbit: '🐰',
  turtle: '🐢',
  lion: '🦁',
  whale: '🐳',
};
const AVATAR_BG = [
  'bg-warning-soft',
  'bg-primary-soft',
  'bg-success-soft',
  'bg-danger-soft',
  'bg-info-soft',
  'bg-grape-soft',
];

export function StudentAvatar({
  avatar,
  size = 48,
  className,
}: {
  avatar: string;
  size?: number;
  className?: string;
}) {
  const key = (AVATARS as readonly string[]).includes(avatar) ? (avatar as AvatarKey) : 'fox';
  return (
    <span
      role="img"
      aria-label={`${key} avatar`}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full',
        AVATAR_BG[AVATARS.indexOf(key) % AVATAR_BG.length],
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.55 }}
    >
      {AVATAR_EMOJI[key]}
    </span>
  );
}

export function Stat({
  icon: Icon,
  value,
  label,
  tone = 'primary',
}: {
  icon: LucideIcon;
  value: ReactNode;
  label: string;
  tone?: 'primary' | 'warning' | 'danger' | 'success' | 'info';
}) {
  const tones = {
    primary: 'bg-primary-soft text-primary',
    warning: 'bg-warning-soft text-warning-ink',
    danger: 'bg-danger-soft text-danger',
    success: 'bg-success-soft text-success-ink',
    info: 'bg-info-soft text-info-ink',
  };
  return (
    <div className="flex items-center gap-3">
      <span className={cn('flex size-10 items-center justify-center rounded-xl', tones[tone])}>
        <Icon className="size-5" aria-hidden />
      </span>
      <div>
        <div className="text-xl leading-tight font-bold">{value}</div>
        <div className="text-xs font-semibold text-muted">{label}</div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------- Page structure
export function PageHeader({
  title,
  subtitle,
  eyebrow,
  actions,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  eyebrow?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1">
        {eyebrow ? (
          <p className="text-xs font-bold tracking-widest text-primary uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
        {subtitle ? <p className="text-muted">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </header>
  );
}

export function SectionHeader({ title, action }: { title: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-xl font-bold">{title}</h2>
      {action}
    </div>
  );
}

/** Centered page column with responsive padding. */
export function Page({
  children,
  width = 'content',
  className,
}: {
  children: ReactNode;
  width?: 'reading' | 'content' | 'wide';
  className?: string;
}) {
  const max = width === 'reading' ? 'max-w-3xl' : width === 'content' ? 'max-w-6xl' : 'max-w-7xl';
  return (
    <div
      className={cn(
        'mx-auto flex w-full flex-col gap-8 px-4 py-6 sm:px-8 sm:py-10',
        max,
        className,
      )}
    >
      {children}
    </div>
  );
}
