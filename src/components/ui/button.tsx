import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'brand' | 'secondary' | 'ghost' | 'danger' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white border-primary hover:bg-primary-hover hover:border-primary-hover',
  /** The cyan→amber gradient of the Mathematics Geeks main site, for the headline call to action. */
  brand:
    'bg-gradient-brand text-white border-transparent shadow-[0_8px_24px_-8px_rgb(14_116_144/0.55)] hover:brightness-110',
  secondary: 'bg-surface text-ink border-border-strong hover:bg-surface-muted',
  ghost: 'bg-transparent text-primary border-transparent hover:bg-primary-soft',
  danger: 'bg-danger text-white border-danger hover:bg-danger-ink hover:border-danger-ink',
  success: 'bg-success text-white border-success hover:bg-success-ink hover:border-success-ink',
};
const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm gap-1.5',
  md: 'h-11 px-5 text-base gap-2',
  lg: 'h-14 px-7 text-[17px] gap-2',
};

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  extra?: string,
) {
  return cn(
    'inline-flex items-center justify-center rounded-xl border-[1.5px] font-bold whitespace-nowrap transition-colors',
    'disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
    variants[variant],
    sizes[size],
    extra,
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  loading,
  fullWidth,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses(variant, size, cn(fullWidth && 'w-full', className))}
      {...rest}
    >
      {loading ? (
        <Loader2 className="size-4 animate-spin" aria-hidden />
      ) : Icon ? (
        <Icon className="size-[18px]" aria-hidden />
      ) : null}
      {children}
      {IconRight && !loading ? <IconRight className="size-[18px]" aria-hidden /> : null}
    </button>
  );
}

/** A Next.js link styled as a button. */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  className,
  children,
  ...rest
}: ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...rest}>
      {Icon ? <Icon className="size-[18px]" aria-hidden /> : null}
      {children}
      {IconRight ? <IconRight className="size-[18px]" aria-hidden /> : null}
    </Link>
  );
}

export function IconButton({
  icon: Icon,
  label,
  className,
  badge,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { icon: LucideIcon; label: string; badge?: number }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'relative inline-flex size-11 items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-surface-muted cursor-pointer disabled:opacity-50',
        className,
      )}
      {...rest}
    >
      <Icon className="size-[22px]" aria-hidden />
      {badge ? (
        <span className="absolute top-1.5 right-1.5 min-w-4 rounded-full bg-danger px-1 text-[10px] leading-4 font-bold text-white">
          {badge > 9 ? '9+' : badge}
        </span>
      ) : null}
    </button>
  );
}
