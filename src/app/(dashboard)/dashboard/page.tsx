'use client';

// AESG Digital Delivery Clinic - Analytics Dashboard
// ═══════════════════════════════════════════════════════════════════

import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import {
  BarChart3,
  Ticket,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Users,
  Package,
  GraduationCap,
} from 'lucide-react';
import { UserRole } from '@/types';
import { isDigitalDeliveryTeam } from '@/lib/auth';
import { getInitials, cn } from '@/lib/utils';

// Demo analytics data
const DASHBOARD_STATS = {
  totalTickets: 156,
  openTickets: 24,
  criticalTickets: 3,
  awaitingResponse: 5,
  avgFirstResponseTime: 45, // minutes
  avgResolutionTime: 240, // minutes
  resolvedThisMonth: 42,
  overdueTickets: 2,
};

const TEAM_STATS = [
  {
    id: 'user_amr',
    name: 'Amr Abdelfatah',
    assignedOpen: 8,
    critical: 1,
    resolved: 15,
    avgResolutionTime: 180,
    capacity: 80,
  },
  {
    id: 'user_mariam',
    name: 'Mariam Hassan',
    assignedOpen: 6,
    critical: 1,
    resolved: 12,
    avgResolutionTime: 220,
    capacity: 60,
  },
  {
    id: 'user_islam',
    name: 'Islam Khairy',
    assignedOpen: 4,
    critical: 1,
    resolved: 15,
    avgResolutionTime: 150,
    capacity: 40,
  },
];

const CATEGORY_STATS = [
  { name: 'Autodesk Revit', count: 45, percentage: 29 },
  { name: 'Autodesk Navisworks', count: 28, percentage: 18 },
  { name: 'BIM Coordination', count: 24, percentage: 15 },
  { name: 'Dynamo', count: 20, percentage: 13 },
  { name: 'ACC', count: 18, percentage: 12 },
  { name: 'Other', count: 21, percentage: 13 },
];

const RECENT_ACTIVITY = [
  { type: 'ticket_resolved', message: 'TKT-0036 resolved by Amr', time: '15 minutes ago' },
  { type: 'ticket_created', message: 'New ticket TKT-0043 from Fatima Ali', time: '30 minutes ago' },
  { type: 'access_approved', message: 'Sheet Manager Pro access approved for Omar', time: '1 hour ago' },
  { type: 'training_requested', message: 'New training request: Advanced Dynamo', time: '2 hours ago' },
  { type: 'consultation_completed', message: 'Consultation CON-0014 completed', time: '1 day ago' },
];

export default function DashboardPage() {
  const { data: session } = useSession();
  const userRole = session?.user?.role as UserRole;

  // Redirect non-DD team members
  if (userRole && !isDigitalDeliveryTeam(userRole)) {
    redirect('/support');
  }

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Digital Delivery team performance and analytics
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
            <Ticket className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{DASHBOARD_STATS.totalTickets}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{DASHBOARD_STATS.openTickets}</div>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="destructive" className="text-xs">
                {DASHBOARD_STATS.criticalTickets} Critical
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Response Time</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{DASHBOARD_STATS.avgFirstResponseTime}m</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">-8%</span> improvement
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved This Month</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {DASHBOARD_STATS.resolvedThisMonth}
            </div>
            <p className="text-xs text-muted-foreground">
              Avg. {Math.round(DASHBOARD_STATS.avgResolutionTime / 60)}h resolution time
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Team Performance */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Team Workload
              </CardTitle>
              <CardDescription>Current capacity and ticket distribution</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {TEAM_STATS.map((member) => (
                <div key={member.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{member.name}</div>
                        <div className="flex gap-2 text-xs text-muted-foreground">
                          <span>{member.assignedOpen} open</span>
                          <span>•</span>
                          <span>{member.resolved} resolved</span>
                          {member.critical > 0 && (
                            <>
                              <span>•</span>
                              <span className="text-red-600">{member.critical} critical</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        member.capacity > 70
                          ? 'bg-red-100 text-red-700 border-red-200'
                          : member.capacity > 50
                            ? 'bg-yellow-100 text-yellow-700 border-yellow-200'
                            : 'bg-green-100 text-green-700 border-green-200'
                      )}
                    >
                      {member.capacity}% capacity
                    </Badge>
                  </div>
                  <Progress value={member.capacity} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Issues by Category
              </CardTitle>
              <CardDescription>Most common technical issues</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {CATEGORY_STATS.map((category) => (
                <div key={category.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>{category.name}</span>
                    <span className="text-muted-foreground">
                      {category.count} ({category.percentage}%)
                    </span>
                  </div>
                  <Progress value={category.percentage} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Alerts */}
          {(DASHBOARD_STATS.overdueTickets > 0 || DASHBOARD_STATS.awaitingResponse > 0) && (
            <Card className="border-amber-200 bg-amber-50/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-amber-800">
                  <AlertTriangle className="h-5 w-5" />
                  Attention Required
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {DASHBOARD_STATS.overdueTickets > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-amber-700">Overdue tickets</span>
                    <Badge variant="destructive">{DASHBOARD_STATS.overdueTickets}</Badge>
                  </div>
                )}
                {DASHBOARD_STATS.awaitingResponse > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-amber-700">Awaiting response</span>
                    <Badge variant="outline" className="bg-amber-100 border-amber-300">
                      {DASHBOARD_STATS.awaitingResponse}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {RECENT_ACTIVITY.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {activity.type === 'ticket_resolved' && (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      )}
                      {activity.type === 'ticket_created' && (
                        <Ticket className="h-4 w-4 text-blue-500" />
                      )}
                      {activity.type === 'access_approved' && (
                        <Package className="h-4 w-4 text-purple-500" />
                      )}
                      {activity.type === 'training_requested' && (
                        <GraduationCap className="h-4 w-4 text-orange-500" />
                      )}
                      {activity.type === 'consultation_completed' && (
                        <Users className="h-4 w-4 text-teal-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Platform Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Add-ins available</span>
                </div>
                <span className="font-medium">12</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Training resources</span>
                </div>
                <span className="font-medium">24</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Consultations this month</span>
                </div>
                <span className="font-medium">18</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
