'use client';

// AESG Digital Delivery Clinic - Sidebar Navigation
// Official AESG Branding: Green #008C95, Gray #343741

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { UserRole } from '@/types';
import {
  Ticket,
  Package,
  GraduationCap,
  Calendar,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { AESGLogo, AESGIcon } from '@/components/ui/aesg-logo';
import { useState } from 'react';

interface SidebarProps {
  userRole: UserRole;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  roles: UserRole[];
  badge?: number;
}

const navItems: NavItem[] = [
  {
    label: 'Support',
    href: '/support',
    icon: Ticket,
    roles: [UserRole.ENGINEER, UserRole.DD_ENGINEER, UserRole.SUPER_ADMIN],
  },
  {
    label: 'Add-in Studio',
    href: '/studio',
    icon: Package,
    roles: [UserRole.ENGINEER, UserRole.DD_ENGINEER, UserRole.SUPER_ADMIN],
  },
  {
    label: 'Learning',
    href: '/learning',
    icon: GraduationCap,
    roles: [UserRole.ENGINEER, UserRole.DD_ENGINEER, UserRole.SUPER_ADMIN],
  },
  {
    label: 'Consultations',
    href: '/consultations',
    icon: Calendar,
    roles: [UserRole.ENGINEER, UserRole.DD_ENGINEER, UserRole.SUPER_ADMIN],
  },
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: BarChart3,
    roles: [UserRole.DD_ENGINEER, UserRole.SUPER_ADMIN],
  },
  {
    label: 'Administration',
    href: '/admin',
    icon: Settings,
    roles: [UserRole.SUPER_ADMIN],
  },
];

export function Sidebar({ userRole }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const filteredNavItems = navItems.filter((item) =>
    item.roles.includes(userRole)
  );

  return (
    <aside
      className={cn(
        'flex flex-col h-screen bg-[#343741] transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-white/10">
        <Link href="/support" className="flex items-center gap-3">
          {isCollapsed ? (
            <AESGIcon color="white" size="md" />
          ) : (
            <AESGLogo color="white" size="md" />
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto scrollbar-thin">
        {filteredNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);

          if (isCollapsed) {
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger className="w-full">
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center justify-center p-2.5 rounded-lg text-sm font-medium transition-all',
                      isActive
                        ? 'bg-[#008C95] text-white'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" className="font-medium">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                isActive
                  ? 'bg-[#008C95] text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="truncate">{item.label}</span>
              {item.badge && item.badge > 0 && (
                <span className="ml-auto bg-white text-[#343741] text-xs px-2 py-0.5 rounded-full font-semibold">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Help & Collapse */}
      <div className="p-2 border-t border-white/10 space-y-1">
        {isCollapsed ? (
          <Tooltip>
            <TooltipTrigger className="w-full">
              <Link
                href="/help"
                className="flex items-center justify-center p-2.5 rounded-lg text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                <HelpCircle className="h-5 w-5" />
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Help & Resources</TooltipContent>
          </Tooltip>
        ) : (
          <Link
            href="/help"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <HelpCircle className="h-5 w-5" />
            <span>Help & Resources</span>
          </Link>
        )}

        <Button
          variant="ghost"
          size="sm"
          className={cn(
            'w-full justify-center text-white/60 hover:text-white hover:bg-white/10',
            !isCollapsed && 'justify-end'
          )}
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <span className="mr-2 text-xs">Collapse</span>
              <ChevronLeft className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}
