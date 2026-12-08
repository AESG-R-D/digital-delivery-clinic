'use client';

// AESG Digital Delivery Clinic - New Support Ticket
// ═══════════════════════════════════════════════════════════════════

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const categories = [
  { value: 'revit', label: 'Revit' },
  { value: 'dynamo', label: 'Dynamo' },
  { value: 'navisworks', label: 'Navisworks' },
  { value: 'autocad', label: 'AutoCAD' },
  { value: 'bim360', label: 'BIM 360 / ACC' },
  { value: 'excel', label: 'Excel / Data' },
  { value: 'general', label: 'General BIM' },
  { value: 'other', label: 'Other' },
];

const impactQuestions = [
  {
    id: 'users_affected',
    question: 'How many users are affected?',
    options: [
      { value: '1', label: 'Just me', score: 1 },
      { value: '2-5', label: '2-5 people', score: 2 },
      { value: '6-20', label: '6-20 people (team)', score: 3 },
      { value: '20+', label: 'More than 20 (department+)', score: 4 },
    ],
  },
  {
    id: 'work_blocked',
    question: 'Is work currently blocked?',
    options: [
      { value: 'no', label: 'No, I can work around it', score: 1 },
      { value: 'partial', label: 'Partially - slowing me down', score: 2 },
      { value: 'yes', label: 'Yes, cannot proceed', score: 3 },
      { value: 'critical', label: 'Critical - deadline at risk', score: 4 },
    ],
  },
  {
    id: 'deadline_impact',
    question: 'Is there a project deadline involved?',
    options: [
      { value: 'none', label: 'No deadline pressure', score: 1 },
      { value: 'weeks', label: 'Deadline in weeks', score: 2 },
      { value: 'days', label: 'Deadline in days', score: 3 },
      { value: 'today', label: 'Deadline today/tomorrow', score: 4 },
    ],
  },
];

export default function NewTicketPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    stepsToReproduce: '',
    projectName: '',
    revitVersion: '',
    impact: {} as Record<string, string>,
  });

  const handleImpactChange = (questionId: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      impact: { ...prev.impact, [questionId]: value },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success('Ticket submitted successfully!', {
      description: 'You will receive updates via email.',
    });

    router.push('/support');
  };

  const isFormValid =
    formData.title &&
    formData.category &&
    formData.description &&
    Object.keys(formData.impact).length === impactQuestions.length;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/support">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-[#343741]">New Support Ticket</h1>
          <p className="text-muted-foreground">
            Describe your issue and we&apos;ll route it to the right specialist
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Issue Details</CardTitle>
            <CardDescription>
              Provide a clear description of your issue
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                placeholder="Brief summary of the issue"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(val) =>
                    val && setFormData((prev) => ({ ...prev, category: val }))
                  }
                >
                  <SelectTrigger className="border-2">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="revitVersion">Revit Version (if applicable)</Label>
                <Select
                  value={formData.revitVersion}
                  onValueChange={(val) =>
                    val && setFormData((prev) => ({ ...prev, revitVersion: val }))
                  }
                >
                  <SelectTrigger className="border-2">
                    <SelectValue placeholder="Select version" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2025">Revit 2025</SelectItem>
                    <SelectItem value="2024">Revit 2024</SelectItem>
                    <SelectItem value="2023">Revit 2023</SelectItem>
                    <SelectItem value="2022">Revit 2022</SelectItem>
                    <SelectItem value="na">Not Applicable</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectName">Project Name</Label>
              <Input
                id="projectName"
                placeholder="e.g., Dubai Marina Tower"
                value={formData.projectName}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, projectName: e.target.value }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe your issue in detail..."
                rows={4}
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="steps">Steps to Reproduce (optional)</Label>
              <Textarea
                id="steps"
                placeholder="1. Open the model&#10;2. Click on...&#10;3. Error appears"
                rows={3}
                value={formData.stepsToReproduce}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    stepsToReproduce: e.target.value,
                  }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Impact Assessment */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Impact Assessment</CardTitle>
            <CardDescription>
              Help us prioritize your ticket appropriately
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {impactQuestions.map((q) => (
              <div key={q.id} className="space-y-3">
                <Label className="text-sm font-medium">{q.question}</Label>
                <RadioGroup
                  value={formData.impact[q.id] || ''}
                  onValueChange={(value) => handleImpactChange(q.id, value)}
                  className="grid gap-2 sm:grid-cols-2"
                >
                  {q.options.map((opt) => (
                    <div
                      key={opt.value}
                      className="flex items-center space-x-2 border rounded-lg p-3 hover:border-[#008C95] hover:bg-[#008C95]/5 cursor-pointer transition-colors"
                    >
                      <RadioGroupItem value={opt.value} id={`${q.id}-${opt.value}`} />
                      <Label
                        htmlFor={`${q.id}-${opt.value}`}
                        className="cursor-pointer flex-1"
                      >
                        {opt.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <Button variant="outline" type="button" asChild>
            <Link href="/support">Cancel</Link>
          </Button>
          <Button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className="bg-[#008C95] hover:bg-[#006b72] min-w-[140px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Submit Ticket
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
