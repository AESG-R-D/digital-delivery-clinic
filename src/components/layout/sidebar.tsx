'use client';

// AESG Digital Delivery Clinic - Sidebar Navigation
// ═══════════════════════════════════════════════════════════════════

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
        'flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground font-bold text-sm">
            DD
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-semibold text-sm text-sidebar-foreground">
                Digital Delivery
              </span>
              <span className="text-xs text-muted-foreground">Clinic</span>
            </div>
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
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-sidebar-primary'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                    )}
                  >
                    <Icon className={cn('h-5 w-5 shrink-0', isActive && 'text-sidebar-primary')} />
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
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-sidebar-primary'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
              )}
            >
              <Icon className={cn('h-5 w-5 shrink-0', isActive && 'text-sidebar-primary')} />
              <span className="truncate">{item.label}</span>
              {item.badge && item.badge > 0 && (
                <span className="ml-auto bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Help & Collapse */}
      <div className="p-2 border-t border-sidebar-border space-y-1">
        {isCollapsed ? (
          <Tooltip>
            <TooltipTrigger className="w-full">
              <Link
                href="/help"
                className="flex items-center justify-center p-2.5 rounded-lg text-muted-foreground hover:bg-sidebar-accent/50 transition-colors"
              >
                <HelpCircle className="h-5 w-5" />
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Help & Resources</TooltipContent>
          </Tooltip>
        ) : (
          <Link
            href="/help"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-sidebar-accent/50 transition-colors"
          >
            <HelpCircle className="h-5 w-5" />
            <span>Help & Resources</span>
          </Link>
        )}

        <Button
          variant="ghost"
          size="sm"
          className={cn(
            'w-full justify-center text-muted-foreground',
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
