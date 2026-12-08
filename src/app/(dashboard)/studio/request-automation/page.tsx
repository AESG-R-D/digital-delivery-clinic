'use client';

// AESG Digital Delivery Clinic - Request Automation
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
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, Wand2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const platforms = [
  { value: 'revit', label: 'Revit' },
  { value: 'dynamo', label: 'Dynamo' },
  { value: 'navisworks', label: 'Navisworks' },
  { value: 'autocad', label: 'AutoCAD' },
  { value: 'excel', label: 'Excel / VBA' },
  { value: 'python', label: 'Python Script' },
  { value: 'other', label: 'Other' },
];

export default function RequestAutomationPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    platform: '',
    description: '',
    currentProcess: '',
    timeSpent: '',
    frequency: '',
    expectedBenefit: '',
    urgency: 'normal',
    attachFiles: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success('Automation request submitted!', {
      description: 'The DD team will review your request and get back to you.',
    });

    router.push('/studio');
  };

  const isFormValid =
    formData.title &&
    formData.platform &&
    formData.description &&
    formData.currentProcess;

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/studio">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-[#343741]">Request Automation</h1>
          <p className="text-muted-foreground">
            Tell us about a repetitive task you&apos;d like automated
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-[#008C95]" />
              Automation Details
            </CardTitle>
            <CardDescription>
              Help us understand what you&apos;d like to automate
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">What do you want to automate? *</Label>
              <Input
                id="title"
                placeholder="e.g., Batch export sheets to PDF with naming convention"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="platform">Platform *</Label>
              <Select
                value={formData.platform}
                onValueChange={(val) =>
                  val && setFormData((prev) => ({ ...prev, platform: val }))
                }
              >
                <SelectTrigger className="border-2">
                  <SelectValue placeholder="Select platform" />
                </SelectTrigger>
                <SelectContent>
                  {platforms.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Detailed Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe what the automation should do, step by step..."
                rows={4}
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentProcess">Current Manual Process *</Label>
              <Textarea
                id="currentProcess"
                placeholder="Describe how you currently do this task manually..."
                rows={3}
                value={formData.currentProcess}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, currentProcess: e.target.value }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="timeSpent">Time spent on this task</Label>
                <Select
                  value={formData.timeSpent}
                  onValueChange={(val) =>
                    val && setFormData((prev) => ({ ...prev, timeSpent: val }))
                  }
                >
                  <SelectTrigger className="border-2">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15min">Less than 15 minutes</SelectItem>
                    <SelectItem value="30min">15-30 minutes</SelectItem>
                    <SelectItem value="1hr">30 minutes - 1 hour</SelectItem>
                    <SelectItem value="2hr">1-2 hours</SelectItem>
                    <SelectItem value="half-day">Half a day</SelectItem>
                    <SelectItem value="full-day">Full day or more</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="frequency">How often do you do this?</Label>
                <Select
                  value={formData.frequency}
                  onValueChange={(val) =>
                    val && setFormData((prev) => ({ ...prev, frequency: val }))
                  }
                >
                  <SelectTrigger className="border-2">
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="biweekly">Every 2 weeks</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="project">Once per project</SelectItem>
                    <SelectItem value="occasional">Occasionally</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="benefit">Expected Benefit</Label>
              <Textarea
                id="benefit"
                placeholder="What would automating this achieve? Time savings, reduced errors, etc."
                rows={2}
                value={formData.expectedBenefit}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, expectedBenefit: e.target.value }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <Checkbox
                id="attachFiles"
                checked={formData.attachFiles}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, attachFiles: checked === true }))
                }
              />
              <Label htmlFor="attachFiles" className="text-sm">
                I have sample files to share (you&apos;ll be contacted to provide them)
              </Label>
            </div>
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <Button variant="outline" type="button" asChild>
            <Link href="/studio">Cancel</Link>
          </Button>
          <Button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className="bg-[#008C95] hover:bg-[#006b72] min-w-[160px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Submit Request
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
