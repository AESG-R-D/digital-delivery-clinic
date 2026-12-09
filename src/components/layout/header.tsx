'use client';

// AESG Digital Delivery Clinic - Header Component
// Official AESG Branding: Green #008C95, Gray #343741

import { Bell, Search, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UserRole } from '@/types';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { getInitials } from '@/lib/utils';
import { useState } from 'react';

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
  const [showUserMenu, setShowUserMenu] = useState(false);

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
        {/* New Ticket Button */}
        <Button asChild className="bg-[#008C95] hover:bg-[#006b72]">
          <Link href="/support/new">
            <Plus className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">New Ticket</span>
          </Link>
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative" asChild>
          <Link href="/support">
            <Bell className="h-5 w-5" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center">
                {notificationCount > 9 ? '9+' : notificationCount}
              </span>
            )}
          </Link>
        </Button>

        {/* User Menu - Simple dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="relative h-10 w-10 rounded-full hover:ring-2 hover:ring-[#008C95] transition-all outline-none"
          >
            <Avatar className="h-10 w-10">
              <AvatarImage src={user.image || undefined} alt={user.name} />
              <AvatarFallback className="bg-[#008C95] text-white">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
          </button>

          {showUserMenu && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowUserMenu(false)}
              />

              {/* Menu */}
              <div className="absolute right-0 top-12 z-50 w-64 rounded-lg border bg-background shadow-lg p-2">
                <div className="px-3 py-2 border-b mb-2">
                  <p className="font-medium text-sm">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {user.role === 'SUPER_ADMIN' ? 'Super Admin' :
                     user.role === 'DD_ENGINEER' ? 'DD Engineer' : 'Engineer'}
                  </Badge>
                </div>

                <Link
                  href="/support"
                  className="flex items-center px-3 py-2 text-sm rounded-md hover:bg-muted"
                  onClick={() => setShowUserMenu(false)}
                >
                  My Profile
                </Link>

                <Link
                  href="/support"
                  className="flex items-center px-3 py-2 text-sm rounded-md hover:bg-muted"
                  onClick={() => setShowUserMenu(false)}
                >
                  Settings
                </Link>

                <div className="border-t mt-2 pt-2">
                  <button
                    onClick={() => signOut({ callbackUrl: '/login' })}
                    className="flex items-center w-full px-3 py-2 text-sm rounded-md hover:bg-muted text-red-600"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
