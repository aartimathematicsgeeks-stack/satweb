'use client';

import { Award, Flame, Star } from 'lucide-react';
import type { AchievementDto } from '@/shared/types';
import { AchievementIcon } from '@/features/progress/achievement-icon';
import { cn } from '@/lib/cn';
import styles from './motion.module.css';

/** "+15 XP" chip that pops in once. */
export function XpPop({ xp, className }: { xp: number; className?: string }) {
  if (xp <= 0) return null;
  return (
    <span
      role="status"
      className={cn(
        styles.pop,
        'inline-flex items-center gap-1 rounded-full bg-warning-soft px-3 py-1 text-sm font-extrabold text-warning-ink',
        className,
      )}
    >
      <Star className="size-4 fill-current" aria-hidden />+{xp} XP
    </span>
  );
}

/** Streak with a gently flickering flame (static when the day isn't done yet). */
export function StreakFlame({
  days,
  activeToday,
  size = 'md',
}: {
  days: number;
  activeToday: boolean;
  size?: 'md' | 'lg';
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 font-extrabold"
      aria-label={`${days} day streak${activeToday ? ', done for today' : ''}`}
    >
      <Flame
        className={cn(
          activeToday && styles.flame,
          size === 'lg' ? 'size-8' : 'size-5',
          activeToday || days > 0 ? 'fill-warning text-warning' : 'text-muted',
        )}
        aria-hidden
      />
      <span className={size === 'lg' ? 'text-2xl' : 'text-base'}>{days}</span>
    </span>
  );
}

const CONFETTI = ['#4f6bed', '#ffb020', '#1fb57a', '#f0605a', '#8b5cf6', '#2c9ceb'];

/** A short confetti burst for big moments (lesson complete, personal best). Decorative only. */
export function Confetti() {
  return (
    <div aria-hidden className="pointer-events-none relative h-0 w-full overflow-visible">
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className={styles.confettiPiece}
          style={{
            left: `${(i * 7 + 4) % 100}%`,
            background: CONFETTI[i % CONFETTI.length],
            animationDelay: `${(i % 5) * 60}ms`,
          }}
        />
      ))}
    </div>
  );
}

/** Banner for badges earned just now. */
export function NewBadges({ achievements }: { achievements: AchievementDto[] }) {
  if (!achievements.length) return null;
  return (
    <div
      role="status"
      className={cn(styles.rise, 'flex flex-col gap-2 rounded-2xl bg-grape-soft p-4')}
    >
      <p className="flex items-center gap-2 font-extrabold text-grape">
        <Award className="size-5" aria-hidden />
        {achievements.length === 1
          ? 'New badge earned!'
          : `${achievements.length} new badges earned!`}
      </p>
      <ul className="flex flex-wrap gap-2">
        {achievements.map((a) => (
          <li
            key={a.id}
            className={cn(
              styles.pop,
              'inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-sm font-bold',
            )}
          >
            <AchievementIcon icon={a.icon} size={24} />
            {a.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export { styles as motion };
