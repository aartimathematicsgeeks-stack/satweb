'use client';

import {
  ClipboardList,
  BookOpen,
  ChartColumn,
  CircleCheckBig,
  CircleHelp,
  Coins,
  CreditCard,
  FileText,
  GraduationCap,
  Images,
  LayoutGrid,
  Mailbox,
  MessageSquareQuote,
  School,
  SlidersHorizontal,
  Sparkles,
  TicketPercent,
  Timer,
  Upload,
  Users,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Permission } from '@/shared/constants';
import { AppShell, type NavItem } from '@/components/shell/app-shell';
import { AccountMenu } from '@/components/shell/accounts';
import { AreaGuard } from '@/components/shell/area-guard';
import { useSession } from '@/store/session';

const ALL: (NavItem & { perm?: Permission })[] = [
  { label: 'Dashboard', href: '/admin', icon: LayoutGrid, exact: true },
  {
    label: 'Review queue',
    href: '/admin/review',
    icon: CircleCheckBig,
    perm: Permission.CONTENT_READ,
  },
  { label: 'Questions', href: '/admin/questions', icon: CircleHelp, perm: Permission.CONTENT_READ },
  { label: 'Lessons', href: '/admin/lessons', icon: BookOpen, perm: Permission.CONTENT_READ },
  {
    label: 'Mock tests',
    href: '/admin/exam-templates',
    icon: Timer,
    perm: Permission.CONTENT_READ,
  },
  { label: 'Bulk import', href: '/admin/imports', icon: Upload, perm: Permission.CONTENT_WRITE },
  { label: 'AI generator', href: '/admin/ai', icon: Sparkles, perm: Permission.AI_GENERATE },
  { label: 'Academics', href: '/admin/academics', icon: School, perm: Permission.CONTENT_READ },
  { label: 'Media', href: '/admin/assets', icon: Images, perm: Permission.CONTENT_READ },
  {
    label: 'Students',
    href: '/admin/students',
    icon: GraduationCap,
    perm: Permission.STUDENTS_VIEW_ALL,
  },
  {
    label: 'Assignments',
    href: '/admin/assignments',
    icon: ClipboardList,
    perm: Permission.ASSIGNMENTS_MANAGE,
  },
  { label: 'Users', href: '/admin/users', icon: Users, perm: Permission.USERS_MANAGE },
  { label: 'Leads', href: '/admin/leads', icon: Mailbox, perm: Permission.LEADS_MANAGE },
  { label: 'Revenue', href: '/admin/revenue', icon: ChartColumn, perm: Permission.BILLING_MANAGE },
  { label: 'Plans', href: '/admin/plans', icon: CreditCard, perm: Permission.BILLING_MANAGE },
  { label: 'Pricing', href: '/admin/pricing', icon: Coins, perm: Permission.BILLING_MANAGE },
  {
    label: 'Promo codes',
    href: '/admin/promo-codes',
    icon: TicketPercent,
    perm: Permission.BILLING_MANAGE,
  },
  {
    label: 'Testimonials',
    href: '/admin/testimonials',
    icon: MessageSquareQuote,
    perm: Permission.SETTINGS_MANAGE,
  },
  {
    label: 'Settings',
    href: '/admin/settings',
    icon: SlidersHorizontal,
    perm: Permission.SETTINGS_MANAGE,
  },
  { label: 'Audit log', href: '/admin/audit', icon: FileText, perm: Permission.AUDIT_VIEW },
];

function AdminShell({ children }: { children: ReactNode }) {
  const perms = useSession((s) => s.me?.user.permissions ?? []);
  const items = ALL.filter((i) => !i.perm || perms.includes(i.perm));
  // Print pages render without app chrome (an A4 sheet and a screen-only toolbar).
  const immersive = /\/print$/.test(usePathname() ?? '');
  return (
    <AppShell
      items={items}
      mobileNav="drawer"
      areaLabel="Content studio"
      homeHref="/admin"
      account={<AccountMenu />}
      immersive={immersive}
    >
      {children}
    </AppShell>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AreaGuard allow={['staff']}>
      <AdminShell>{children}</AdminShell>
    </AreaGuard>
  );
}
