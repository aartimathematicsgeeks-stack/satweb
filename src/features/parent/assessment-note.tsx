'use client';

import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Banner, ButtonLink } from '@/components/ui';
import {
  clearHandoff,
  handoffGradeLevel,
  loadHandoff,
  localStore,
  type AssessmentHandoff,
} from '@/features/assessment/handoff';

/** "a, b and c" */
export function joinTitles(titles: string[]): string {
  if (titles.length < 2) return titles[0] ?? '';
  return `${titles.slice(0, -1).join(', ')} and ${titles[titles.length - 1]}`;
}

/**
 * Parent dashboard note after the free assessment (read from this browser's localStorage only):
 * the topics worth practicing and the next step. Dismissing it forgets the hand-off.
 */
export function AssessmentNote({ hasChildren }: { hasChildren: boolean }) {
  const [handoff, setHandoff] = useState<AssessmentHandoff | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage exists only in the browser
    setHandoff(loadHandoff(localStore()));
  }, []);
  if (!handoff) return null;

  const dismiss = () => {
    clearHandoff(localStore());
    setHandoff(null);
  };
  const topics = joinTitles(handoff.focus);
  const classReady =
    handoffGradeLevel(handoff) !== null ? ' Their program is already filled in.' : '';
  const next = hasChildren
    ? 'Open your student’s profile below and start a practice set on those skills. Every answer comes with an explanation.'
    : `Add your student’s profile first, then start a practice set on those skills.${classReady}`;

  return (
    <Banner
      tone="info"
      title={
        topics
          ? 'Where to start, from the Quick Assessment'
          : 'Thanks for taking the Quick Assessment'
      }
      onDismiss={dismiss}
      action={
        hasChildren ? null : (
          <ButtonLink href="/parent/children/new" size="sm" icon={Plus}>
            Add your student
          </ButtonLink>
        )
      }
    >
      {topics
        ? `The Quick Assessment showed these skills are worth practicing: ${topics}. ${next}`
        : hasChildren
          ? 'Open your student’s profile below to keep practicing.'
          : `Add your student’s profile to keep practicing.${classReady}`}
    </Banner>
  );
}
