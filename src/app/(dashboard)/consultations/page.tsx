'use client';

// AESG Digital Delivery Clinic - Consultations Module
// ═══════════════════════════════════════════════════════════════════

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Calendar, Clock, Video, MapPin, Plus, User } from 'lucide-react';
import Link from 'next/link';
import { getInitials, formatDateTime } from '@/lib/utils';
import { ConsultationStatus, MeetingType } from '@/types';

// Demo consultations data
const DEMO_CONSULTATIONS = [
  {
    id: 'con_1',
    consultationNumber: 'CON-0015',
    specialistName: 'Amr Abdelfatah',
    specialistTitle: 'BIM Specialist',
    scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    duration: 30,
    status: ConsultationStatus.CONFIRMED,
    meetingType: MeetingType.TEAMS,
    topic: 'Revit model optimization strategies',
  },
  {
    id: 'con_2',
    consultationNumber: 'CON-0014',
    specialistName: 'Mariam Hassan',
    specialistTitle: 'Digital Delivery Engineer',
    scheduledAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    duration: 30,
    status: ConsultationStatus.COMPLETED,
    meetingType: MeetingType.TEAMS,
    topic: 'Navisworks clash workflow setup',
  },
  {
    id: 'con_3',
    consultationNumber: 'CON-0013',
    specialistName: 'Islam Khairy',
    specialistTitle: 'Digital Delivery Lead',
    scheduledAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
    duration: 30,
    status: ConsultationStatus.COMPLETED,
    meetingType: MeetingType.IN_PERSON,
    topic: 'BIM execution plan review',
  },
];

// Demo specialists for booking
const DEMO_SPECIALISTS = [
  {
    id: 'user_amr',
    name: 'Amr Abdelfatah',
    title: 'BIM Specialist',
    expertise: ['Revit', 'Dynamo', 'Model Performance'],
    nextAvailable: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'user_mariam',
    name: 'Mariam Hassan',
    title: 'Digital Delivery Engineer',
    expertise: ['Navisworks', 'BIM Coordination', 'ACC'],
    nextAvailable: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'user_islam',
    name: 'Islam Khairy',
    title: 'Digital Delivery Lead',
    expertise: ['BIM Strategy', 'Standards', 'Automation'],
    nextAvailable: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  },
];

function getStatusBadge(status: ConsultationStatus) {
  switch (status) {
    case ConsultationStatus.SCHEDULED:
      return <Badge className="bg-blue-100 text-blue-700 border-blue-200">Scheduled</Badge>;
    case ConsultationStatus.CONFIRMED:
      return <Badge className="bg-green-100 text-green-700 border-green-200">Confirmed</Badge>;
    case ConsultationStatus.COMPLETED:
      return <Badge variant="secondary">Completed</Badge>;
    case ConsultationStatus.CANCELLED:
      return <Badge variant="destructive">Cancelled</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

export default function ConsultationsPage() {
  const upcoming = DEMO_CONSULTATIONS.filter(
    (c) => c.status === ConsultationStatus.CONFIRMED || c.status === ConsultationStatus.SCHEDULED
  );
  const past = DEMO_CONSULTATIONS.filter(
    (c) => c.status === ConsultationStatus.COMPLETED || c.status === ConsultationStatus.CANCELLED
  );

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Consultations</h1>
          <p className="text-muted-foreground">
            Book 30-minute one-to-one sessions with Digital Delivery specialists
          </p>
        </div>
        <Button asChild>
          <Link href="/consultations/book">
            <Plus className="h-4 w-4 mr-2" />
            Book Consultation
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Consultations */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Upcoming Sessions</h2>
            {upcoming.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-8 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-4">No upcoming consultations</p>
                  <Button asChild variant="outline">
                    <Link href="/consultations/book">Book a Session</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {upcoming.map((consultation) => (
                  <Card key={consultation.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="flex items-center gap-4 py-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {getInitials(consultation.specialistName)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{consultation.topic}</span>
                          {getStatusBadge(consultation.status)}
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {consultation.specialistName}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDateTime(consultation.scheduledAt)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {consultation.duration} min
                          </span>
                          <span className="flex items-center gap-1">
                            {consultation.meetingType === MeetingType.TEAMS ? (
                              <>
                                <Video className="h-3 w-3" />
                                Teams
                              </>
                            ) : (
                              <>
                                <MapPin className="h-3 w-3" />
                                In-Person
                              </>
                            )}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Reschedule
                        </Button>
                        {consultation.meetingType === MeetingType.TEAMS && (
                          <Button size="sm">Join Meeting</Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Past Consultations */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Past Sessions</h2>
            <div className="space-y-3">
              {past.map((consultation) => (
                <Card key={consultation.id} className="bg-muted/30">
                  <CardContent className="flex items-center gap-4 py-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-muted text-muted-foreground text-sm">
                        {getInitials(consultation.specialistName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <span className="font-medium text-sm">{consultation.topic}</span>
                      <div className="flex gap-3 text-xs text-muted-foreground">
                        <span>{consultation.specialistName}</span>
                        <span>•</span>
                        <span>{formatDateTime(consultation.scheduledAt)}</span>
                      </div>
                    </div>
                    {getStatusBadge(consultation.status)}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Specialists Sidebar */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Available Specialists</h2>
          <div className="space-y-4">
            {DEMO_SPECIALISTS.map((specialist) => (
              <Card key={specialist.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {getInitials(specialist.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base">{specialist.name}</CardTitle>
                      <CardDescription className="text-xs">{specialist.title}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {specialist.expertise.map((exp) => (
                      <Badge key={exp} variant="secondary" className="text-xs">
                        {exp}
                      </Badge>
                    ))}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Next available: {formatDateTime(specialist.nextAvailable)}
                  </div>
                  <Button size="sm" className="w-full" asChild>
                    <Link href={`/consultations/book?specialist=${specialist.id}`}>
                      Book Session
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
