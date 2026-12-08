'use client';

// AESG Digital Delivery Clinic - Book Consultation
// ═══════════════════════════════════════════════════════════════════

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { ArrowLeft, CalendarDays, Clock, Loader2, Video } from 'lucide-react';
import { toast } from 'sonner';
import { getInitials } from '@/lib/utils';

const specialists = [
  {
    id: 'amr',
    name: 'Amr Abdelfatah',
    title: 'BIM Automation Specialist',
    expertise: ['Revit API', 'Dynamo', 'Python', 'Data Management'],
    availability: 'Mon-Thu',
    image: null,
  },
  {
    id: 'mariam',
    name: 'Mariam Hassan',
    title: 'BIM Coordinator',
    expertise: ['Coordination', 'Navisworks', 'BIM 360', 'Standards'],
    availability: 'Mon-Fri',
    image: null,
  },
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00',
];

export default function BookConsultationPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [date, setDate] = useState<Date | undefined>();
  const [formData, setFormData] = useState({
    specialist: '',
    timeSlot: '',
    topic: '',
    description: '',
    meetingType: 'video',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success('Consultation booked!', {
      description: 'You will receive a calendar invite shortly.',
    });

    router.push('/consultations');
  };

  const isFormValid =
    formData.specialist &&
    date &&
    formData.timeSlot &&
    formData.topic;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/consultations">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-[#343741]">Book Consultation</h1>
          <p className="text-muted-foreground">
            Schedule a 30-minute session with a Digital Delivery specialist
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Select Specialist */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Select Specialist</CardTitle>
            <CardDescription>
              Choose who you&apos;d like to meet with
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={formData.specialist}
              onValueChange={(val) =>
                setFormData((prev) => ({ ...prev, specialist: val }))
              }
              className="grid gap-4 md:grid-cols-2"
            >
              {specialists.map((specialist) => (
                <div
                  key={specialist.id}
                  className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    formData.specialist === specialist.id
                      ? 'border-[#008C95] bg-[#008C95]/5'
                      : 'border-border hover:border-[#008C95]/50'
                  }`}
                >
                  <RadioGroupItem
                    value={specialist.id}
                    id={specialist.id}
                    className="absolute top-4 right-4"
                  />
                  <Label htmlFor={specialist.id} className="cursor-pointer">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-[#008C95] text-white">
                          {getInitials(specialist.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-semibold text-[#343741]">{specialist.name}</p>
                        <p className="text-sm text-muted-foreground">{specialist.title}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {specialist.expertise.slice(0, 3).map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                          Available: {specialist.availability}
                        </p>
                      </div>
                    </div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Select Date & Time */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-[#008C95]" />
                Select Date
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(date) => {
                  const day = date.getDay();
                  return day === 0 || day === 6 || date < new Date();
                }}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#008C95]" />
                Select Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((slot) => (
                  <Button
                    key={slot}
                    type="button"
                    variant={formData.timeSlot === slot ? 'default' : 'outline'}
                    className={
                      formData.timeSlot === slot
                        ? 'bg-[#008C95] hover:bg-[#006b72]'
                        : ''
                    }
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, timeSlot: slot }))
                    }
                  >
                    {slot}
                  </Button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4 text-center">
                All times are in UAE Time (GMT+4)
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Meeting Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Meeting Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Topic *</Label>
              <Input
                id="topic"
                placeholder="Brief topic for the consultation"
                value={formData.topic}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, topic: e.target.value }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Textarea
                id="description"
                placeholder="Any additional context or questions you'd like to discuss..."
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>

            <div className="space-y-2">
              <Label>Meeting Type</Label>
              <RadioGroup
                value={formData.meetingType}
                onValueChange={(val) =>
                  setFormData((prev) => ({ ...prev, meetingType: val }))
                }
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="video" id="video" />
                  <Label htmlFor="video" className="flex items-center gap-2 cursor-pointer">
                    <Video className="h-4 w-4" />
                    Video Call (Teams)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="in-person" id="in-person" />
                  <Label htmlFor="in-person" className="cursor-pointer">
                    In Person (Dubai Office)
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <Button variant="outline" type="button" asChild>
            <Link href="/consultations">Cancel</Link>
          </Button>
          <Button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className="bg-[#008C95] hover:bg-[#006b72] min-w-[180px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Booking...
              </>
            ) : (
              <>
                <CalendarDays className="mr-2 h-4 w-4" />
                Book Consultation
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
