'use client';

// AESG Digital Delivery Clinic - Ticket Detail Page
// ═══════════════════════════════════════════════════════════════════

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  Clock,
  User,
  MessageSquare,
  Paperclip,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { getInitials } from '@/lib/utils';

// Demo ticket data
const demoTicket = {
  id: 'TKT-0042',
  title: 'Revit 2024 crashes when opening large models',
  status: 'IN_PROGRESS',
  priority: 'HIGH',
  category: 'Revit',
  createdAt: '2024-12-08T10:30:00Z',
  updatedAt: '2024-12-09T14:20:00Z',
  requester: {
    name: 'Sarah Ahmed',
    email: 'sarah.ahmed@aesg.com',
    department: 'Architecture',
  },
  assignee: {
    name: 'Amr Abdelfatah',
    email: 'amr@aesg.com',
  },
  description: `When opening models larger than 500MB, Revit 2024 crashes during the loading phase. This happens consistently with our Dubai Marina Tower project file.

Error message: "Revit has encountered a serious error and needs to close"

The issue started occurring after updating to the latest Revit patch.`,
  stepsToReproduce: `1. Open Revit 2024
2. Click File > Open
3. Select the Dubai Marina Tower.rvt file (650MB)
4. Wait for loading - crashes at ~80% progress`,
  projectName: 'Dubai Marina Tower',
  revitVersion: '2024.2',
  comments: [
    {
      id: 1,
      author: { name: 'Amr Abdelfatah', role: 'DD_ENGINEER' },
      content: 'Hi Sarah, I\'ve received your ticket. I\'ll investigate the crash logs and get back to you shortly.',
      createdAt: '2024-12-08T11:15:00Z',
      isInternal: false,
    },
    {
      id: 2,
      author: { name: 'Amr Abdelfatah', role: 'DD_ENGINEER' },
      content: 'Internal note: Checked Revit journals - appears to be related to memory allocation. Need to verify if it\'s the new patch or model complexity.',
      createdAt: '2024-12-08T14:30:00Z',
      isInternal: true,
    },
    {
      id: 3,
      author: { name: 'Sarah Ahmed', role: 'ENGINEER' },
      content: 'Thanks Amr! Let me know if you need me to share the model file or any additional information.',
      createdAt: '2024-12-08T15:00:00Z',
      isInternal: false,
    },
    {
      id: 4,
      author: { name: 'Amr Abdelfatah', role: 'DD_ENGINEER' },
      content: 'Found the issue - it\'s a known bug in patch 2024.2.1. Autodesk has released a hotfix. I\'ll send you the download link and instructions.',
      createdAt: '2024-12-09T10:00:00Z',
      isInternal: false,
    },
  ],
};

const statusColors: Record<string, string> = {
  SUBMITTED: 'bg-gray-100 text-gray-700',
  ASSIGNED: 'bg-blue-100 text-blue-700',
  IN_PROGRESS: 'bg-violet-100 text-violet-700',
  WAITING_ENGINEER: 'bg-amber-100 text-amber-700',
  RESOLVED: 'bg-emerald-100 text-emerald-700',
  CLOSED: 'bg-gray-100 text-gray-600',
};

const priorityColors: Record<string, string> = {
  CRITICAL: 'bg-red-100 text-red-700 border-red-200',
  HIGH: 'bg-orange-100 text-orange-700 border-orange-200',
  MEDIUM: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  LOW: 'bg-green-100 text-green-700 border-green-200',
};

export default function TicketDetailPage() {
  const params = useParams();
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitComment = async () => {
    if (!newComment.trim()) return;
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setNewComment('');
    setIsSubmitting(false);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <Button variant="ghost" size="icon" asChild className="mt-1">
            <Link href="/support">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm font-mono text-muted-foreground">
                {params.id || demoTicket.id}
              </span>
              <Badge className={statusColors[demoTicket.status]}>
                {demoTicket.status.replace('_', ' ')}
              </Badge>
              <Badge variant="outline" className={priorityColors[demoTicket.priority]}>
                {demoTicket.priority}
              </Badge>
            </div>
            <h1 className="text-2xl font-bold text-[#343741]">{demoTicket.title}</h1>
          </div>
        </div>
        <Button className="bg-[#008C95] hover:bg-[#006b72]">
          <CheckCircle2 className="mr-2 h-4 w-4" />
          Mark Resolved
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="whitespace-pre-wrap text-sm">{demoTicket.description}</p>

              {demoTicket.stepsToReproduce && (
                <>
                  <Separator />
                  <div>
                    <h4 className="font-medium text-sm mb-2">Steps to Reproduce</h4>
                    <p className="whitespace-pre-wrap text-sm text-muted-foreground">
                      {demoTicket.stepsToReproduce}
                    </p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Comments */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Communication ({demoTicket.comments.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {demoTicket.comments.map((comment) => (
                <div
                  key={comment.id}
                  className={`p-4 rounded-lg ${
                    comment.isInternal
                      ? 'bg-amber-50 border border-amber-200'
                      : 'bg-muted/50'
                  }`}
                >
                  {comment.isInternal && (
                    <Badge variant="outline" className="mb-2 text-amber-700 border-amber-300">
                      Internal Note
                    </Badge>
                  )}
                  <div className="flex items-start gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-[#008C95] text-white text-xs">
                        {getInitials(comment.author.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{comment.author.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(comment.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm">{comment.content}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* New Comment */}
              <div className="pt-4 border-t">
                <Textarea
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  rows={3}
                  className="mb-3"
                />
                <div className="flex justify-between items-center">
                  <Button variant="outline" size="sm">
                    <Paperclip className="mr-2 h-4 w-4" />
                    Attach File
                  </Button>
                  <Button
                    onClick={handleSubmitComment}
                    disabled={!newComment.trim() || isSubmitting}
                    className="bg-[#008C95] hover:bg-[#006b72]"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground">Requester</label>
                <div className="flex items-center gap-2 mt-1">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="bg-[#008C95] text-white text-xs">
                      {getInitials(demoTicket.requester.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{demoTicket.requester.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {demoTicket.requester.department}
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <label className="text-xs text-muted-foreground">Assignee</label>
                <div className="flex items-center gap-2 mt-1">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="bg-[#343741] text-white text-xs">
                      {getInitials(demoTicket.assignee.name)}
                    </AvatarFallback>
                  </Avatar>
                  <p className="text-sm font-medium">{demoTicket.assignee.name}</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground">Category</label>
                  <p className="text-sm font-medium">{demoTicket.category}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Revit Version</label>
                  <p className="text-sm font-medium">{demoTicket.revitVersion}</p>
                </div>
              </div>

              <Separator />

              <div>
                <label className="text-xs text-muted-foreground">Project</label>
                <p className="text-sm font-medium">{demoTicket.projectName}</p>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Created:</span>
                  <span>{formatDate(demoTicket.createdAt)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Updated:</span>
                  <span>{formatDate(demoTicket.updatedAt)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
