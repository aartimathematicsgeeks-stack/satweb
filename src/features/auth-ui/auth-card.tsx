import type { ReactNode } from 'react';

/** Card frame shared by the sign-in/up screens. */
export function AuthCard({
  title,
  subtitle,
  children,
  footer,
  emoji,
}: {
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  emoji?: string;
}) {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-6 rounded-[1.5rem] border border-border bg-surface p-6 shadow-card sm:p-8">
        <header className="flex flex-col gap-2">
          {emoji ? (
            <span
              aria-hidden
              className="mb-1 flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-2xl"
            >
              {emoji}
            </span>
          ) : null}
          <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
          {subtitle ? <p className="text-ink-secondary">{subtitle}</p> : null}
        </header>
        {children}
      </div>
      {footer ? <div className="text-center text-sm text-ink-secondary">{footer}</div> : null}
    </div>
  );
}
