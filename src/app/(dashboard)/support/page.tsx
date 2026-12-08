'use client';

// AESG Digital Delivery Clinic - Support Module
// ═══════════════════════════════════════════════════════════════════

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Plus,
  Search,
  AlertCircle,
  Clock,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { UserRole, TicketStatus, TicketPriority } from '@/types';
import { cn, formatRelativeTime, getInitials, getPriorityConfig, getStatusConfig } from '@/lib/utils';
import { isDigitalDeliveryTeam } from '@/lib/auth';

// Demo ticket data - will be replaced with database queries
const DEMO_TICKETS = [
  {
    id: 'tkt_1',
    ticketNumber: 'TKT-0042',
    title: 'Revit model crashes on save to central',
    description: 'When I try to save the central model, Revit crashes after showing "Synchronizing with Central" for about 30 seconds.',
    priority: TicketPriority.CRITICAL,
    status: TicketStatus.IN_PROGRESS,
    categoryName: 'Autodesk Revit',
    projectName: 'Al Maryah Tower',
    createdById: 'user_sarah',
    createdByName: 'Sarah Ahmed',
    assignedToId: 'user_amr',
    assignedToName: 'Amr Abdelfatah',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    updatedAt: new Date(Date.now() - 45 * 60 * 1000), // 45 min ago
  },
  {
    id: 'tkt_2',
    ticketNumber: 'TKT-0041',
    title: 'Navisworks clash export failing',
    description: 'Cannot export clash report to Excel. The process starts but fails at 80% with no error message.',
    priority: TicketPriority.HIGH,
    status: TicketStatus.ASSIGNED,
    categoryName: 'Autodesk Navisworks',
    projectName: 'Dubai Creek Harbour',
    createdById: 'user_omar',
    createdByName: 'Omar Hassan',
    assignedToId: 'user_mariam',
    assignedToName: 'Mariam Hassan',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: 'tkt_3',
    ticketNumber: 'TKT-0040',
    title: 'ACC model synchronization issue',
    description: 'Team members cannot see the latest model updates in ACC. Changes made yesterday are not visible.',
    priority: TicketPriority.HIGH,
    status: TicketStatus.SUBMITTED,
    categoryName: 'Autodesk Construction Cloud',
    projectName: 'EXPO 2025 Pavilion',
    createdById: 'user_fatima',
    createdByName: 'Fatima Ali',
    assignedToId: null,
    assignedToName: null,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    updatedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
  },
  {
    id: 'tkt_4',
    ticketNumber: 'TKT-0039',
    title: 'Dynamo script performance issue',
    description: 'The room numbering Dynamo script is running very slowly on the new project. Takes over 10 minutes.',
    priority: TicketPriority.MEDIUM,
    status: TicketStatus.IN_PROGRESS,
    categoryName: 'Dynamo',
    projectName: 'Al Maryah Tower',
    createdById: 'user_ahmed',
    createdByName: 'Ahmed Khalil',
    assignedToId: 'user_amr',
    assignedToName: 'Amr Abdelfatah',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
  },
  {
    id: 'tkt_5',
    ticketNumber: 'TKT-0038',
    title: 'BIM documentation standards question',
    description: 'Need clarification on the naming convention for view templates in multi-discipline projects.',
    priority: TicketPriority.LOW,
    status: TicketStatus.WAITING_FOR_ENGINEER,
    categoryName: 'BIM Documentation',
    projectName: 'General',
    createdById: 'user_layla',
    createdByName: 'Layla Mahmoud',
    assignedToId: 'user_islam',
    assignedToName: 'Islam Khairy',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
  },
  {
    id: 'tkt_6',
    ticketNumber: 'TKT-0037',
    title: 'Revit family parameter issues',
    description: 'Shared parameters not loading correctly in curtain wall family. Instance parameters show as type.',
    priority: TicketPriority.MEDIUM,
    status: TicketStatus.RESOLVED,
    categoryName: 'Autodesk Revit',
    projectName: 'Dubai Creek Harbour',
    createdById: 'user_sarah',
    createdByName: 'Sarah Ahmed',
    assignedToId: 'user_mariam',
    assignedToName: 'Mariam Hassan',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    resolvedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
];

export default function SupportPage() {
  const { data: session } = useSession();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  const userRole = session?.user?.role as UserRole;
  const userId = session?.user?.id;
  const isDDTeam = userRole && isDigitalDeliveryTeam(userRole);

  // Filter tickets based on user role and filters
  const filteredTickets = DEMO_TICKETS.filter((ticket) => {
    // Role-based filtering
    if (!isDDTeam && ticket.createdById !== userId) {
      return false;
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (
        !ticket.ticketNumber.toLowerCase().includes(query) &&
        !ticket.title.toLowerCase().includes(query) &&
        !ticket.projectName.toLowerCase().includes(query)
      ) {
        return false;
      }
    }

    // Status filter
    if (statusFilter !== 'all' && ticket.status !== statusFilter) {
      return false;
    }

    // Priority filter
    if (priorityFilter !== 'all' && ticket.priority !== priorityFilter) {
      return false;
    }

    return true;
  });

  // Calculate stats
  const stats = {
    total: filteredTickets.length,
    critical: filteredTickets.filter((t) => t.priority === TicketPriority.CRITICAL).length,
    open: filteredTickets.filter((t) =>
      ![TicketStatus.RESOLVED, TicketStatus.CLOSED].includes(t.status)
    ).length,
    unassigned: filteredTickets.filter((t) => !t.assignedToId).length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Technical Support</h1>
          <p className="text-muted-foreground">
            {isDDTeam
              ? 'Manage and resolve technical support tickets'
              : 'Submit and track your technical support requests'}
          </p>
        </div>
        <Button asChild>
          <Link href="/support/new">
            <Plus className="h-4 w-4 mr-2" />
            New Ticket
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              {isDDTeam ? 'All tickets' : 'Your tickets'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical</CardTitle>
            <div className="h-4 w-4 rounded-full bg-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.critical}</div>
            <p className="text-xs text-muted-foreground">Need immediate attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.open}</div>
            <p className="text-xs text-muted-foreground">Awaiting resolution</p>
          </CardContent>
        </Card>
        {isDDTeam && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unassigned</CardTitle>
              <AlertCircle className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">{stats.unassigned}</div>
              <p className="text-xs text-muted-foreground">Need assignment</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tickets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={(val) => val && setStatusFilter(val)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {Object.values(TicketStatus).map((status) => (
              <SelectItem key={status} value={status}>
                {getStatusConfig(status).label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={(val) => val && setPriorityFilter(val)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            {Object.values(TicketPriority).map((priority) => (
              <SelectItem key={priority} value={priority}>
                {getPriorityConfig(priority).label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Tickets Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Ticket</TableHead>
                <TableHead>Title</TableHead>
                <TableHead className="w-[120px]">Priority</TableHead>
                <TableHead className="w-[150px]">Status</TableHead>
                <TableHead className="w-[150px]">Category</TableHead>
                {isDDTeam && <TableHead className="w-[150px]">Assigned To</TableHead>}
                <TableHead className="w-[120px]">Updated</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTickets.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={isDDTeam ? 8 : 7} className="h-32 text-center">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="h-8 w-8" />
                      <p>No tickets found</p>
                      <Button asChild variant="outline" size="sm">
                        <Link href="/support/new">Create a new ticket</Link>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredTickets.map((ticket) => {
                  const priorityConfig = getPriorityConfig(ticket.priority);
                  const statusConfig = getStatusConfig(ticket.status);

                  return (
                    <TableRow key={ticket.id} className="group">
                      <TableCell className="font-mono text-sm">
                        {ticket.ticketNumber}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <Link
                            href={`/support/${ticket.id}`}
                            className="font-medium hover:text-primary hover:underline"
                          >
                            {ticket.title}
                          </Link>
                          <span className="text-xs text-muted-foreground">
                            {ticket.projectName} • {ticket.createdByName}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn(
                            'gap-1',
                            priorityConfig.bgColor,
                            priorityConfig.color,
                            priorityConfig.borderColor
                          )}
                        >
                          <span className={cn('h-2 w-2 rounded-full', priorityConfig.dotColor)} />
                          {priorityConfig.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn(
                            statusConfig.bgColor,
                            statusConfig.color,
                            statusConfig.borderColor
                          )}
                        >
                          {statusConfig.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {ticket.categoryName}
                      </TableCell>
                      {isDDTeam && (
                        <TableCell>
                          {ticket.assignedToName ? (
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className="text-xs bg-primary/10 text-primary">
                                  {getInitials(ticket.assignedToName)}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm">{ticket.assignedToName}</span>
                            </div>
                          ) : (
                            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                              Unassigned
                            </Badge>
                          )}
                        </TableCell>
                      )}
                      <TableCell className="text-sm text-muted-foreground">
                        {formatRelativeTime(ticket.updatedAt)}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          asChild
                        >
                          <Link href={`/support/${ticket.id}`}>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
