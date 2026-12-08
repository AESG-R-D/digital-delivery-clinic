'use client';

// AESG Digital Delivery Clinic - Application Shell
// ═══════════════════════════════════════════════════════════════════

import { Sidebar } from './sidebar';
import { Header } from './header';
import { UserRole } from '@/types';

interface AppShellProps {
  children: React.ReactNode;
  user: {
    name: string;
    email: string;
    role: UserRole;
    image?: string | null;
  };
  notificationCount?: number;
}

export function AppShell({ children, user, notificationCount = 0 }: AppShellProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar userRole={user.role} />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header user={user} notificationCount={notificationCount} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          {children}
        </main>
      </div>
    </div>
  );
}
