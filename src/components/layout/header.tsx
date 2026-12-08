'use client';

// AESG Digital Delivery Clinic - Header Component
// ═══════════════════════════════════════════════════════════════════

import { Bell, Search, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { UserMenu } from './user-menu';
import { UserRole } from '@/types';
import Link from 'next/link';

interface HeaderProps {
  user: {
    name: string;
    email: string;
    role: UserRole;
    image?: string | null;
  };
  notificationCount?: number;
}

export function Header({ user, notificationCount = 0 }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-6">
      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search tickets, add-ins, content..."
          className="pl-10 bg-muted/50 border-0 focus-visible:bg-background focus-visible:ring-1"
        />
      </div>

      {/* Quick Actions */}
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground shadow hover:bg-primary/90 h-8 px-3">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Link href="/support/new" className="w-full">New Support Ticket</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/studio/request-automation" className="w-full">Request Automation</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/learning/request" className="w-full">Request Training</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/consultations/book" className="w-full">Book Consultation</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9 relative">
            <Bell className="h-5 w-5" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center">
                {notificationCount > 9 ? '9+' : notificationCount}
              </span>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              Notifications
              {notificationCount > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {notificationCount} new
                </Badge>
              )}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notificationCount === 0 ? (
              <div className="py-8 text-center text-sm text-muted-foreground">
                No new notifications
              </div>
            ) : (
              <>
                <div className="max-h-[300px] overflow-y-auto">
                  {/* Sample notifications - replace with real data */}
                  <DropdownMenuItem className="flex flex-col items-start gap-1 py-3 cursor-pointer">
                    <span className="font-medium text-sm">Ticket TKT-0042 Assigned</span>
                    <span className="text-xs text-muted-foreground">
                      You have been assigned a new critical ticket
                    </span>
                    <span className="text-xs text-muted-foreground">2 minutes ago</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex flex-col items-start gap-1 py-3 cursor-pointer">
                    <span className="font-medium text-sm">Access Request Approved</span>
                    <span className="text-xs text-muted-foreground">
                      Your request for Sheet Manager Pro has been approved
                    </span>
                    <span className="text-xs text-muted-foreground">1 hour ago</span>
                  </DropdownMenuItem>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="justify-center text-primary">
                  <Link href="/notifications" className="w-full text-center">View all notifications</Link>
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <UserMenu user={user} />
      </div>
    </header>
  );
}
