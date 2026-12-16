import type { LessonBlock } from '@/shared/validation';
import type { LessonSnapshot } from '@/server/modules/learn/domain/lesson-snapshot';

/** Upper bound on lesson text sent with a tutor message (about 750 tokens). */
export const LESSON_EXCERPT_CHARS = 3000;

/**
 * Sections that teach the method. Introductions, checks and interactives add little here, and
 * the OBJECTIVES section repeats `objectives`.
 */
const TEACHING_KINDS = new Set(['CONCEPT', 'WORKED_EXAMPLE', 'SUMMARY']);

function blockText(b: LessonBlock): string | null {
  switch (b.type) {
    case 'heading':
      return b.text;
    case 'paragraph':
      return b.text;
    case 'math':
      return `$$${b.latex}$$`;
    case 'callout':
      // Fun facts don't help explain the method.
      return b.variant === 'fun-fact'
        ? null
        : `${b.variant === 'warning' ? 'Watch out' : 'Tip'}: ${b.text}`;
    case 'list':
      return b.items.map((it, i) => `${b.ordered ? `${i + 1}.` : '-'} ${it}`).join('\n');
    case 'table':
      return [b.headers.join(' | '), ...b.rows.map((r) => r.join(' | '))].join('\n');
    case 'example':
      return [
        `Example: ${b.problem}`,
        ...b.steps.map((s, i) => `Step ${i + 1}: ${s}`),
        `Answer: ${b.answer}`,
      ].join('\n');
    // Images can't be read as text; reveals and embedded questions are practice, not method.
    case 'image':
    case 'reveal':
    case 'question':
    case 'divider':
      return null;
  }
}

/**
 * The teaching part of a published lesson as plain text for the tutor prompt: title,
 * objectives, concept explanations, worked examples and the summary, cut to `max` characters
 * at a line or sentence boundary. Null when the lesson has nothing usable.
 */
export function lessonExcerpt(snap: LessonSnapshot, max = LESSON_EXCERPT_CHARS): string | null {
  const parts: string[] = [`Lesson: ${snap.title}`];
  if (snap.summary) parts.push(snap.summary);
  if (snap.objectives.length) parts.push(`Objectives: ${snap.objectives.join('; ')}`);
  for (const sec of snap.sections) {
    if (!TEACHING_KINDS.has(sec.kind)) continue;
    const body = sec.blocks
      // A heading that repeats the section title adds nothing.
      .filter((b) => !(b.type === 'heading' && b.text.trim() === sec.title.trim()))
      .map(blockText)
      .filter((t): t is string => !!t?.trim());
    if (body.length) parts.push(`${sec.title}:\n${body.join('\n')}`);
  }
  if (parts.length === 1) return null;
  const text = parts
    .join('\n\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('\n'), cut.lastIndexOf('. '));
  return `${(stop > max * 0.6 ? cut.slice(0, stop + 1) : cut).trim()} …`;
}
