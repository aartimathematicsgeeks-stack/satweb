import { cn } from '@/lib/cn';

/** Pretty-printed, read-only JSON (metadata, settings, payloads). */
export function JsonView({
  value,
  className,
  label,
}: {
  value: unknown;
  className?: string;
  label?: string;
}) {
  let text: string;
  try {
    text = value === undefined ? 'undefined' : (JSON.stringify(value, null, 2) ?? String(value));
  } catch {
    text = String(value);
  }
  return (
    <pre
      aria-label={label}
      className={cn(
        'max-h-96 overflow-auto rounded-xl bg-ink/[0.04] p-3 font-mono text-xs leading-5 whitespace-pre-wrap break-words text-ink-secondary',
        className,
      )}
    >
      {text}
    </pre>
  );
}
