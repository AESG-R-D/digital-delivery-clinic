'use client';

// AESG Digital Delivery Clinic - Learning Module
// ═══════════════════════════════════════════════════════════════════

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BookOpen,
  Search,
  Play,
  FileText,
  Clock,
  Bookmark,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react';
import Link from 'next/link';
import { ContentType } from '@/types';
import { getContentTypeConfig } from '@/lib/utils';

// Demo learning content
const DEMO_CONTENT = [
  {
    id: 'content_1',
    title: 'Getting Started with Revit Worksharing',
    slug: 'revit-worksharing-basics',
    description: 'Learn the fundamentals of worksharing in Revit including central models, local copies, and synchronization.',
    contentType: ContentType.VIDEO,
    categoryName: 'Autodesk Revit',
    duration: 45,
    isBookmarked: false,
    progress: 0,
    isCompleted: false,
  },
  {
    id: 'content_2',
    title: 'BIM Coordination Best Practices',
    slug: 'bim-coordination-best-practices',
    description: 'Comprehensive guide to effective BIM coordination workflows and clash detection strategies.',
    contentType: ContentType.GUIDE,
    categoryName: 'BIM Coordination',
    duration: 30,
    isBookmarked: true,
    progress: 60,
    isCompleted: false,
  },
  {
    id: 'content_3',
    title: 'Introduction to Dynamo for Revit',
    slug: 'dynamo-introduction',
    description: 'Start your visual programming journey with Dynamo. Learn nodes, wires, and basic automation.',
    contentType: ContentType.VIDEO,
    categoryName: 'Dynamo',
    duration: 90,
    isBookmarked: false,
    progress: 100,
    isCompleted: true,
  },
  {
    id: 'content_4',
    title: 'AESG BIM Standards Documentation',
    slug: 'aesg-bim-standards',
    description: 'Official AESG BIM standards including naming conventions, LOD requirements, and documentation guidelines.',
    contentType: ContentType.PDF,
    categoryName: 'BIM Standards',
    duration: null,
    isBookmarked: true,
    progress: 0,
    isCompleted: false,
  },
  {
    id: 'content_5',
    title: 'Navisworks Clash Detection Workshop',
    slug: 'navisworks-clash-workshop',
    description: 'Recorded workshop on setting up and running effective clash detection in Navisworks Manage.',
    contentType: ContentType.WORKSHOP,
    categoryName: 'Autodesk Navisworks',
    duration: 120,
    isBookmarked: false,
    progress: 25,
    isCompleted: false,
  },
  {
    id: 'content_6',
    title: 'ACC Project Setup Guide',
    slug: 'acc-project-setup',
    description: 'Step-by-step guide to setting up new projects in Autodesk Construction Cloud.',
    contentType: ContentType.ARTICLE,
    categoryName: 'Autodesk Construction Cloud',
    duration: 15,
    isBookmarked: false,
    progress: 100,
    isCompleted: true,
  },
];

function ContentIcon({ type }: { type: ContentType }) {
  switch (type) {
    case ContentType.VIDEO:
    case ContentType.WORKSHOP:
      return <Play className="h-4 w-4" />;
    case ContentType.PDF:
    case ContentType.DOCUMENTATION:
      return <FileText className="h-4 w-4" />;
    default:
      return <BookOpen className="h-4 w-4" />;
  }
}

export default function LearningPage() {
  const inProgress = DEMO_CONTENT.filter((c) => c.progress > 0 && c.progress < 100);
  const completed = DEMO_CONTENT.filter((c) => c.isCompleted);
  const bookmarked = DEMO_CONTENT.filter((c) => c.isBookmarked);

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Learning Library</h1>
          <p className="text-muted-foreground">
            Training resources and documentation from the Digital Delivery team
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/learning/request">
            <GraduationCap className="h-4 w-4 mr-2" />
            Request Training
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgress.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completed.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bookmarked</CardTitle>
            <Bookmark className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookmarked.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Resources</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{DEMO_CONTENT.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search content..." className="pl-10" />
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Content</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="bookmarked">Bookmarked</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DEMO_CONTENT.map((content) => (
              <ContentCard key={content.id} content={content} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {inProgress.map((content) => (
              <ContentCard key={content.id} content={content} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="bookmarked" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {bookmarked.map((content) => (
              <ContentCard key={content.id} content={content} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {completed.map((content) => (
              <ContentCard key={content.id} content={content} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

interface ContentCardProps {
  content: (typeof DEMO_CONTENT)[0];
}

function ContentCard({ content }: ContentCardProps) {
  const typeConfig = getContentTypeConfig(content.contentType);

  return (
    <Card className="group hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <Badge variant="outline" className={typeConfig.color}>
            <ContentIcon type={content.contentType} />
            <span className="ml-1">{typeConfig.label}</span>
          </Badge>
          {content.isBookmarked && (
            <Bookmark className="h-4 w-4 text-primary fill-primary" />
          )}
        </div>
        <CardTitle className="text-base mt-2 line-clamp-2">{content.title}</CardTitle>
        <CardDescription className="text-xs">{content.categoryName}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {content.description}
        </p>
        {content.duration && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{content.duration} min</span>
          </div>
        )}
        {content.progress > 0 && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{content.progress}%</span>
            </div>
            <Progress value={content.progress} className="h-1" />
          </div>
        )}
        <Button variant="outline" size="sm" className="w-full" asChild>
          <Link href={`/learning/${content.slug}`}>
            {content.isCompleted ? 'Review' : content.progress > 0 ? 'Continue' : 'Start'}
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
