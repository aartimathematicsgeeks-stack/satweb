'use client';

import { useQuery } from '@tanstack/react-query';
import { Bell, CreditCard, Settings, TrendingUp, Users } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { AppShell, type NavItem } from '@/components/shell/app-shell';
import { AccountMenu } from '@/components/shell/accounts';
import { AreaGuard } from '@/components/shell/area-guard';
import { api } from '@/lib/api';
import { parentKeys } from '@/features/parent/hooks';
import { useMode, useSession } from '@/store/session';
import { paymentsEnabled } from '@/shared/constants';

function ParentShell({ children }: { children: ReactNode }) {
  const mode = useMode();
  const router = useRouter();
  const pathname = usePathname();
  const renewal = useSession((s) => !!s.me?.consentRenewalRequired);
  // Updated legal terms must be accepted before using the parent area.
  useEffect(() => {
    if (renewal) router.replace('/onboarding');
  }, [renewal, router]);
  const notifications = useQuery({
    queryKey: parentKeys.notifications,
    queryFn: () => api.notifications.list(),
    enabled: mode === 'parent',
    refetchInterval: 60_000,
  });
  const unread = notifications.data?.filter((n) => !n.readAt).length ?? 0;
  const items: NavItem[] = [
    { label: 'Students', href: '/parent', icon: Users, exact: true },
    { label: 'Progress', href: '/parent/progress', icon: TrendingUp },
    ...(paymentsEnabled() ? [{ label: 'Plan', href: '/parent/billing', icon: CreditCard }] : []),
    { label: 'Updates', href: '/parent/notifications', icon: Bell, badge: unread || undefined },
    { label: 'Settings', href: '/parent/settings', icon: Settings },
  ];
  return (
    <AppShell
      items={items}
      mobileNav="tabs"
      areaLabel="Parent"
      homeHref="/parent"
      account={<AccountMenu />}
      // Print pages (worksheets, papers) render without app chrome.
      immersive={pathname.startsWith('/parent/print/')}
    >
      {children}
    </AppShell>
  );
}

export default function ParentLayout({ children }: { children: ReactNode }) {
  return (
    <AreaGuard allow={['parent']}>
      <ParentShell>{children}</ParentShell>
    </AreaGuard>
  );
}
