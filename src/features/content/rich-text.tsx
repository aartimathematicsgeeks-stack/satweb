import { cn } from '@/lib/cn';
import { renderMathMarkup } from './math-markup';

const variants = {
  body: 'text-base leading-7',
  small: 'text-sm leading-6',
  question: 'text-question font-semibold',
  /** Question stem where the screen must fit without scrolling (practice workspace). */
  questionCompact: 'text-lg leading-7 font-semibold',
  title: 'text-lg font-bold leading-7',
} as const;

/**
 * Renders authored content text (lesson paragraphs, question stems, options, explanations):
 * light markup (**bold**, *italic*, line breaks) and KaTeX math ($inline$, $$block$$).
 * Works in server and client components (KaTeX renders to HTML strings).
 * Safety: all text is HTML-escaped before markup is applied; KaTeX runs with trust:false.
 */
export function RichText({
  text,
  variant = 'body',
  className,
  as: As = 'div',
}: {
  text: string;
  variant?: keyof typeof variants;
  className?: string;
  as?: 'div' | 'span';
}) {
  return (
    <As
      className={cn('rich-text', variants[variant], className)}
      dangerouslySetInnerHTML={{ __html: renderMathMarkup(text) }}
    />
  );
}

/** Plain-text version for aria-labels and previews. */
export function plainText(text: string): string {
  return text.replace(/\$\$?([^$]+)\$\$?/g, '$1').replace(/\*\*?([^*]+)\*\*?/g, '$1');
}
