// AESG Digital Delivery Clinic - Dashboard Layout
// ═══════════════════════════════════════════════════════════════════
// This layout wraps all authenticated pages with the app shell

import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { AppShell } from '@/components/layout';
import { UserRole } from '@/types';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const user = {
    name: session.user.name || 'Unknown User',
    email: session.user.email || '',
    role: (session.user.role as UserRole) || UserRole.ENGINEER,
    image: session.user.image,
  };

  // TODO: Fetch actual notification count from database
  const notificationCount = 3;

  return (
    <AppShell user={user} notificationCount={notificationCount}>
      {children}
    </AppShell>
  );
}
