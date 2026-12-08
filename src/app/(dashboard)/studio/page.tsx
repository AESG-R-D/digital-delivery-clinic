'use client';

// AESG Digital Delivery Clinic - Add-in Studio Module
// ═══════════════════════════════════════════════════════════════════

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Package, Search, Sparkles, Download, ExternalLink } from 'lucide-react';
import Link from 'next/link';

// Demo add-ins data
const DEMO_ADDINS = [
  {
    id: 'addin_1',
    name: 'Sheet Manager Pro',
    slug: 'sheet-manager-pro',
    shortDescription: 'Batch create and manage Revit sheets with advanced naming and numbering options.',
    category: 'Revit Add-ins',
    currentVersion: '2.1.0',
    supportedSoftware: ['Revit 2023', 'Revit 2024'],
    iconUrl: null,
    hasAccess: true,
  },
  {
    id: 'addin_2',
    name: 'Clash Reporter',
    slug: 'clash-reporter',
    shortDescription: 'Export Navisworks clashes to Excel with screenshots and detailed information.',
    category: 'Navisworks Tools',
    currentVersion: '1.3.0',
    supportedSoftware: ['Navisworks 2024'],
    iconUrl: null,
    hasAccess: false,
    accessPending: true,
  },
  {
    id: 'addin_3',
    name: 'Parameter Sync',
    slug: 'parameter-sync',
    shortDescription: 'Synchronize shared parameters between linked Revit models automatically.',
    category: 'Revit Add-ins',
    currentVersion: '1.0.0',
    supportedSoftware: ['Revit 2024'],
    iconUrl: null,
    hasAccess: false,
  },
  {
    id: 'addin_4',
    name: 'Model Health Check',
    slug: 'model-health-check',
    shortDescription: 'Analyze Revit model performance and get recommendations for optimization.',
    category: 'Revit Add-ins',
    currentVersion: '1.5.2',
    supportedSoftware: ['Revit 2023', 'Revit 2024'],
    iconUrl: null,
    hasAccess: true,
  },
  {
    id: 'addin_5',
    name: 'ACC Sync Tool',
    slug: 'acc-sync-tool',
    shortDescription: 'Enhanced synchronization tools for Autodesk Construction Cloud projects.',
    category: 'ACC Tools',
    currentVersion: '0.9.0',
    supportedSoftware: ['ACC'],
    iconUrl: null,
    hasAccess: false,
  },
  {
    id: 'addin_6',
    name: 'Room Data Manager',
    slug: 'room-data-manager',
    shortDescription: 'Import and export room data between Revit and Excel spreadsheets.',
    category: 'Dynamo Packages',
    currentVersion: '2.0.1',
    supportedSoftware: ['Revit 2023', 'Revit 2024', 'Dynamo 2.x'],
    iconUrl: null,
    hasAccess: true,
  },
];

export default function StudioPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Add-in Studio</h1>
          <p className="text-muted-foreground">
            Discover and request access to AESG Digital Delivery tools
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search add-ins..." className="pl-10" />
        </div>
      </div>

      {/* Add-in Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {DEMO_ADDINS.map((addin) => (
          <Card key={addin.id} className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                    <Package className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{addin.name}</CardTitle>
                    <CardDescription className="text-xs">{addin.category}</CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  v{addin.currentVersion}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {addin.shortDescription}
              </p>
              <div className="flex flex-wrap gap-1">
                {addin.supportedSoftware.map((sw) => (
                  <Badge key={sw} variant="secondary" className="text-xs">
                    {sw}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center justify-between pt-2">
                {addin.hasAccess ? (
                  <Badge className="bg-green-100 text-green-700 border-green-200">
                    <Download className="h-3 w-3 mr-1" />
                    Access Granted
                  </Badge>
                ) : addin.accessPending ? (
                  <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">
                    Pending Approval
                  </Badge>
                ) : (
                  <Badge variant="outline">Request Access</Badge>
                )}
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/studio/${addin.slug}`}>
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Request Automation CTA */}
      <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20 text-primary">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">Have an automation idea?</h3>
              <p className="text-sm text-muted-foreground">
                Submit a request and our team will evaluate it for development.
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href="/studio/request-automation">Request Automation</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
