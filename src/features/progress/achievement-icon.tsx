import {
  Award,
  BookOpen,
  Brain,
  CalendarCheck,
  ClipboardCheck,
  Crown,
  FileText,
  Flame,
  Footprints,
  Gem,
  GraduationCap,
  Library,
  Medal,
  Mountain,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Sun,
  Target,
  Trophy,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useId } from 'react';
import type { AchievementDto } from '@/shared/types';
import { cn } from '@/lib/cn';

/** Badge icon names (achievements.icon, set in prisma/seed/gamification.ts) to their pictures. */
const ICONS: Record<string, LucideIcon> = {
  footsteps: Footprints,
  flash: Zap,
  trophy: Trophy,
  target: Target,
  gem: Gem,
  brain: Brain,
  crown: Crown,
  flame: Flame,
  bonfire: Flame,
  sun: Sun,
  mountain: Mountain,
  shield: Shield,
  book: BookOpen,
  library: Library,
  graduation: GraduationCap,
  star: Star,
  medal: Medal,
  calendar: CalendarCheck,
  'document-text': FileText,
  clipboard: ClipboardCheck,
  rocket: Rocket,
  sparkles: Sparkles,
};

export type BadgeTier = 'bronze' | 'silver' | 'gold' | 'legend';

const TIER_STYLE: Record<BadgeTier, { light: string; dark: string; ink: string; label: string }> = {
  bronze: { light: '#f3b98a', dark: '#a0522d', ink: '#ffffff', label: 'Bronze' },
  silver: { light: '#f4f6f9', dark: '#97a1b3', ink: '#4b5568', label: 'Silver' },
  gold: { light: '#ffe48f', dark: '#dd9a05', ink: '#7a4800', label: 'Gold' },
  legend: { light: '#dccbff', dark: '#7c3aed', ink: '#ffffff', label: 'Legend' },
};
const LOCKED = { light: '#eef0f5', dark: '#c3c8d6', ink: '#8a90a8' };

/**
 * Each badge's tier from its step on its ladder (badges with the same criterion, by threshold):
 * the first third bronze, then silver, then gold, and the top step legend.
 */
export function badgeTiers(list: AchievementDto[]): Map<string, BadgeTier> {
  const tiers = new Map<string, BadgeTier>();
  const ladders = new Map<string, AchievementDto[]>();
  for (const a of list) ladders.set(a.criterion, [...(ladders.get(a.criterion) ?? []), a]);
  for (const steps of ladders.values()) {
    steps.sort((x, y) => x.threshold - y.threshold);
    steps.forEach((a, i) => {
      const f = steps.length === 1 ? 0 : i / (steps.length - 1);
      tiers.set(a.id, f === 1 ? 'legend' : f < 1 / 3 ? 'bronze' : f < 2 / 3 ? 'silver' : 'gold');
    });
  }
  return tiers;
}

/**
 * The next badge to earn on each ladder (lowest unearned threshold per criterion), closest first:
 * a varied "working towards" list rather than several steps of one ladder.
 */
export function nextBadges(list: AchievementDto[], take = 4): AchievementDto[] {
  const next = new Map<string, AchievementDto>();
  for (const a of list) {
    if (a.earnedAt) continue;
    const cur = next.get(a.criterion);
    if (!cur || a.threshold < cur.threshold) next.set(a.criterion, a);
  }
  return [...next.values()].sort((a, b) => b.progress - a.progress).slice(0, take);
}

/**
 * A badge as a medal: a ribbon and a disc in its tier colour, with the badge's own icon on the
 * disc (the medal is the larger shape; the icon sits inside it). Grey until earned. `size` is the
 * medal's width; it is a little taller than wide.
 */
export function AchievementIcon({
  icon,
  tier = 'gold',
  earned = true,
  size = 48,
  className,
}: {
  icon: string;
  tier?: BadgeTier;
  earned?: boolean;
  size?: number;
  className?: string;
}) {
  const Icon = ICONS[icon] ?? Award;
  const t = earned ? TIER_STYLE[tier] : LOCKED;
  const id = `medal${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const h = size * 1.25;
  return (
    <span
      aria-hidden
      className={cn('relative inline-block shrink-0', className)}
      style={{ width: size, height: h }}
    >
      <svg viewBox="0 0 48 60" width={size} height={h} className="absolute inset-0">
        <defs>
          <linearGradient id={`${id}-disc`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={t.light} />
            <stop offset="1" stopColor={t.dark} />
          </linearGradient>
        </defs>
        <path d="M11 0h10l7 22h-10z" fill={earned ? '#4f6bed' : '#d5d9e4'} />
        <path d="M37 0H27l-7 22h10z" fill={earned ? '#e5533d' : '#c9cedb'} />
        <circle cx="24" cy="39" r="19" fill={`url(#${id}-disc)`} />
        <circle
          cx="24"
          cy="39"
          r="15"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeWidth="1.6"
        />
      </svg>
      <Icon
        className="absolute"
        style={{
          color: t.ink,
          width: size * 0.4,
          height: size * 0.4,
          left: size * 0.3,
          top: (39 / 60) * h - size * 0.2,
        }}
        strokeWidth={2.4}
      />
    </span>
  );
}

export const tierLabel = (tier: BadgeTier) => TIER_STYLE[tier].label;
