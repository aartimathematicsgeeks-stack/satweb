import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Icon + serif title + text card for marketing pages (lucide icon, thin border, no emoji). */
export function IconCard({
  icon: Icon,
  title,
  children,
  className,
  as: As = 'div',
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li';
}) {
  return (
    <As
      className={cn(
        'flex flex-col gap-4 rounded-card border border-border bg-surface p-6',
        className,
      )}
    >
      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
        <Icon className="size-5" aria-hidden />
      </span>
      <h3 className="font-display text-xl font-extrabold tracking-tight">{title}</h3>
      <div className="text-ink-secondary">{children}</div>
    </As>
  );
}
