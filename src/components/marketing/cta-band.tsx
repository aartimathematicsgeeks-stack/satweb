import { ButtonLink } from '@/components/ui';
import { PrimaryCta } from './header-actions';

/** Closing call-to-action band (night tone). */
export function CtaBand({
  eyebrow = 'Start free',
  title = 'See where your student stands, then build from there',
  text = 'Create a parent account in two minutes, add your student and start with lessons, practice and a first mock test. No card needed.',
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-night text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 sm:px-8 sm:py-20 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">{eyebrow}</p>
          <h2
            id="cta-title"
            className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.1]"
          >
            {title}
          </h2>
          <p className="text-lg text-white/75">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <PrimaryCta label="Create a free account" />
          <ButtonLink
            href="/free-assessment"
            size="lg"
            variant="ghost"
            className="border-white/40! text-white! hover:bg-white/10!"
          >
            Try the Quick Assessment
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
