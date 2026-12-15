'use client';

import {
  Award,
  BookOpen,
  House,
  MessagesSquare,
  ScanSearch,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { AppShell, type NavItem } from '@/components/shell/app-shell';
import { StudentAccount } from '@/components/shell/accounts';
import { AreaGuard } from '@/components/shell/area-guard';
import { SessionExpiredNotice, useStudentSessionGuard } from '@/features/student/session-expiry';
import { useSession } from '@/store/session';

const items: NavItem[] = [
  { label: 'Home', href: '/student', icon: House, exact: true },
  { label: 'Learn', href: '/student/learn', icon: BookOpen },
  { label: 'Practice', href: '/student/practice', icon: Zap },
  { label: 'Review', href: '/student/review', icon: ScanSearch },
  { label: 'Tests', href: '/student/exams', icon: Timer },
  { label: 'Me', href: '/student/progress', icon: Trophy },
  { label: 'Badges', href: '/student/achievements', icon: Award },
  { label: 'Ask tutor', href: '/student/tutor', icon: MessagesSquare },
];

function StudentShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const name = useSession((s) => s.student?.student.displayName);
  const expired = useStudentSessionGuard();
  // The exam player is full-screen and distraction-free; print pages render without app chrome.
  const immersive = pathname.startsWith('/student/exam/') || pathname.startsWith('/student/print/');
  // A practice set in progress gets the whole screen on laptops (it has its own way back).
  const focus = /^\/student\/practice\/[0-9a-f-]{36}$/i.test(pathname);
  return (
    <AppShell
      items={items}
      mobileNav="tabs"
      areaLabel={name}
      homeHref="/student"
      account={<StudentAccount />}
      immersive={immersive}
      focus={focus}
    >
      {children}
      {expired ? <SessionExpiredNotice /> : null}
    </AppShell>
  );
}

export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <AreaGuard allow={['student']}>
      <StudentShell>{children}</StudentShell>
    </AreaGuard>
  );
}
