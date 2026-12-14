'use client';

import { ArrowRight, LayoutDashboard } from 'lucide-react';
import { ButtonLink } from '@/components/ui';
import { useCtaTarget } from '@/features/public/hooks';
import { cn } from '@/lib/cn';

/** Header CTAs: Log in / Start free for visitors, "Go to dashboard" once signed in. */
export function HeaderActions({ className, stacked }: { className?: string; stacked?: boolean }) {
  const { signedIn, dashboardHref } = useCtaTarget();
  if (signedIn) {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <ButtonLink
          href={dashboardHref}
          icon={LayoutDashboard}
          size={stacked ? 'lg' : 'md'}
          className={cn(stacked && 'w-full')}
        >
          Go to dashboard
        </ButtonLink>
      </div>
    );
  }
  return (
    <div className={cn('flex items-center gap-2', stacked && 'flex-col items-stretch', className)}>
      <ButtonLink
        href="/login"
        variant={stacked ? 'secondary' : 'ghost'}
        size={stacked ? 'lg' : 'md'}
      >
        Log in
      </ButtonLink>
      <ButtonLink href="/register" iconRight={ArrowRight} size={stacked ? 'lg' : 'md'}>
        Start free
      </ButtonLink>
    </div>
  );
}

/** Primary CTA used in page bodies; switches to the dashboard for signed-in visitors. */
export function PrimaryCta({
  label = 'Start free',
  size = 'lg',
  variant = 'primary',
}: {
  label?: string;
  size?: 'md' | 'lg';
  variant?: 'primary' | 'brand' | 'secondary';
}) {
  const { signedIn, dashboardHref } = useCtaTarget();
  return signedIn ? (
    <ButtonLink href={dashboardHref} size={size} variant={variant} icon={LayoutDashboard}>
      Go to dashboard
    </ButtonLink>
  ) : (
    <ButtonLink href="/register" size={size} variant={variant} iconRight={ArrowRight}>
      {label}
    </ButtonLink>
  );
}
