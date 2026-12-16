import { ArrowUpRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/cn';
import { MAIN_SITE_URL } from '@/shared/constants';

const LABEL = 'Mathematics Geek';

/**
 * Pill linking to the parent site, mirroring the "SAT Genius" pill in the
 * mathematicsgeek.com header (same colours, sparkle and arrow).
 * - `full`: sparkle, label and arrow (wide screens).
 * - `compact`: sparkle and label, smaller (beside the mobile menu button).
 * - `icon`: sparkle and arrow only, where the desktop nav is tight.
 */
export function MainSiteLink({
  variant = 'full',
  className,
}: {
  variant?: 'full' | 'compact' | 'icon';
  className?: string;
}) {
  const small = variant === 'compact';
  return (
    <a
      href={MAIN_SITE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${LABEL} main site (opens in a new tab)`}
      title={variant === 'icon' ? `${LABEL} main site` : undefined}
      className={cn(
        'items-center rounded-full border font-bold whitespace-nowrap text-primary transition-all',
        small
          ? 'gap-1 border-primary-bright/30 bg-[#f0fdfa] px-2.5 py-1 text-xs'
          : 'gap-1.5 border-primary-bright/35 bg-gradient-to-r from-[#f0fdfa] to-accent-soft px-3 py-1.5 text-sm hover:border-accent hover:shadow-sm',
        className ?? 'inline-flex',
      )}
    >
      <Sparkles className={cn('text-accent', small ? 'size-3' : 'size-3.5')} aria-hidden />
      {variant === 'icon' ? null : <span>{LABEL}</span>}
      {small ? null : <ArrowUpRight className="size-3.5" aria-hidden />}
    </a>
  );
}
