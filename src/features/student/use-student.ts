'use client';

import { useSession } from '@/store/session';
import { gradeBand, type GradeBand } from './format';

/** The open child profile plus its age band (for tone and text size). */
export function useStudent() {
  const student = useSession((s) => s.student?.student ?? null);
  const band: GradeBand = gradeBand(student?.grade.level);
  return { student, band };
}
