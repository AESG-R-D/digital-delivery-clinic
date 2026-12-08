'use client';

// AESG Digital Delivery Clinic - Administration
// ═══════════════════════════════════════════════════════════════════

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Users,
  Settings,
  Shield,
  Activity,
  Bell,
  Database,
  Wrench,
} from 'lucide-react';
import { getInitials } from '@/lib/utils';

const stats = [
  { label: 'Total Users', value: '127', icon: Users, change: '+12 this month' },
  { label: 'Active Tickets', value: '34', icon: Activity, change: '8 critical' },
  { label: 'DD Engineers', value: '5', icon: Wrench, change: '2 available' },
  { label: 'System Health', value: '99.9%', icon: Database, change: 'All systems go' },
];

const recentUsers = [
  { name: 'Ahmed Khalil', email: 'ahmed.khalil@aesg.com', role: 'Engineer', department: 'Architecture', joined: '2024-12-05' },
  { name: 'Layla Mahmoud', email: 'layla.mahmoud@aesg.com', role: 'Engineer', department: 'Project Delivery', joined: '2024-12-03' },
  { name: 'Omar Hassan', email: 'omar.hassan@aesg.com', role: 'Engineer', department: 'MEP Engineering', joined: '2024-11-28' },
];

const systemLogs = [
  { time: '14:32:05', level: 'INFO', message: 'User sarah.ahmed@aesg.com logged in' },
  { time: '14:30:22', level: 'INFO', message: 'Ticket TKT-0045 assigned to amr@aesg.com' },
  { time: '14:28:15', level: 'WARN', message: 'High memory usage detected on worker-2' },
  { time: '14:25:00', level: 'INFO', message: 'Scheduled backup completed successfully' },
  { time: '14:20:33', level: 'INFO', message: 'New add-in access request from omar.hassan@aesg.com' },
];

export default function AdminPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#343741]">Administration</h1>
          <p className="text-muted-foreground">System management and configuration</p>
        </div>
        <Button className="bg-[#008C95] hover:bg-[#006b72]">
          <Settings className="mr-2 h-4 w-4" />
          System Settings
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold text-[#343741]">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[#008C95]/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-[#008C95]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="users" className="space-y-4">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="users" className="data-[state=active]:bg-[#008C95] data-[state=active]:text-white">
            <Users className="mr-2 h-4 w-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="roles" className="data-[state=active]:bg-[#008C95] data-[state=active]:text-white">
            <Shield className="mr-2 h-4 w-4" />
            Roles & Permissions
          </TabsTrigger>
          <TabsTrigger value="logs" className="data-[state=active]:bg-[#008C95] data-[state=active]:text-white">
            <Activity className="mr-2 h-4 w-4" />
            System Logs
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-[#008C95] data-[state=active]:text-white">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Manage user accounts and access</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentUsers.map((user) => (
                  <div
                    key={user.email}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback className="bg-[#008C95] text-white">
                          {getInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <Badge variant="outline">{user.role}</Badge>
                        <p className="text-xs text-muted-foreground mt-1">{user.department}</p>
                      </div>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <Card>
            <CardHeader>
              <CardTitle>Roles & Permissions</CardTitle>
              <CardDescription>Configure access control</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { role: 'Super Admin', users: 1, permissions: 'Full access to all features' },
                  { role: 'DD Engineer', users: 4, permissions: 'Manage tickets, add-ins, and training content' },
                  { role: 'Engineer', users: 122, permissions: 'Submit tickets, request access, view content' },
                ].map((role) => (
                  <div
                    key={role.role}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{role.role}</p>
                      <p className="text-sm text-muted-foreground">{role.permissions}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="secondary">{role.users} users</Badge>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs">
          <Card>
            <CardHeader>
              <CardTitle>System Logs</CardTitle>
              <CardDescription>Recent system activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 font-mono text-sm">
                {systemLogs.map((log, i) => (
                  <div key={i} className="flex items-start gap-4 p-2 rounded hover:bg-muted/50">
                    <span className="text-muted-foreground">{log.time}</span>
                    <Badge
                      variant="outline"
                      className={
                        log.level === 'WARN'
                          ? 'text-amber-600 border-amber-200'
                          : log.level === 'ERROR'
                          ? 'text-red-600 border-red-200'
                          : 'text-green-600 border-green-200'
                      }
                    >
                      {log.level}
                    </Badge>
                    <span className="flex-1">{log.message}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure system notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Notification settings will be available in a future update.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
