'use client';

import { PracticePlayer } from './player';
import { useRouteParam } from '@/features/student/route-params';

/** Reads the session id from the route and mounts a fresh player per session. */
export function PracticeRoute() {
  const sessionId = useRouteParam('sessionId');
  return <PracticePlayer key={sessionId} sessionId={sessionId} />;
}
