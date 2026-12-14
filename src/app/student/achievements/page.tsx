import { AchievementsScreen } from '@/features/progress/achievements-screen';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function AchievementsPage() {
  return <AchievementsScreen />;
}
