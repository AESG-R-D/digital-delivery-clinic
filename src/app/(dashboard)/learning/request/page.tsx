'use client';

// AESG Digital Delivery Clinic - Request Training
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
import { ArrowLeft, GraduationCap, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const categories = [
  { value: 'revit', label: 'Revit' },
  { value: 'dynamo', label: 'Dynamo / Visual Programming' },
  { value: 'python', label: 'Python for BIM' },
  { value: 'navisworks', label: 'Navisworks' },
  { value: 'bim360', label: 'BIM 360 / ACC' },
  { value: 'coordination', label: 'BIM Coordination' },
  { value: 'standards', label: 'Standards & Best Practices' },
  { value: 'workflows', label: 'Project Workflows' },
  { value: 'other', label: 'Other' },
];

const formats = [
  { value: 'video', label: 'Pre-recorded Video' },
  { value: 'live', label: 'Live Workshop' },
  { value: 'documentation', label: 'Written Documentation' },
  { value: 'hands-on', label: 'Hands-on Lab' },
  { value: 'any', label: 'Any Format' },
];

export default function RequestTrainingPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    topic: '',
    category: '',
    description: '',
    currentKnowledge: '',
    preferredFormat: '',
    groupTraining: false,
    attendees: '',
    urgency: 'normal',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success('Training request submitted!', {
      description: 'We will review your request and add it to our content pipeline.',
    });

    router.push('/learning');
  };

  const isFormValid = formData.topic && formData.category && formData.description;

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/learning">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-[#343741]">Request Training</h1>
          <p className="text-muted-foreground">
            Tell us what you&apos;d like to learn
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-[#008C95]" />
              Training Request
            </CardTitle>
            <CardDescription>
              Help us understand what training content would be valuable for you
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Training Topic *</Label>
              <Input
                id="topic"
                placeholder="e.g., Creating custom Revit families with parameters"
                value={formData.topic}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, topic: e.target.value }))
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
                <Label htmlFor="format">Preferred Format</Label>
                <Select
                  value={formData.preferredFormat}
                  onValueChange={(val) =>
                    val && setFormData((prev) => ({ ...prev, preferredFormat: val }))
                  }
                >
                  <SelectTrigger className="border-2">
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    {formats.map((f) => (
                      <SelectItem key={f.value} value={f.value}>
                        {f.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">What would you like to learn? *</Label>
              <Textarea
                id="description"
                placeholder="Describe what specific skills or knowledge you're looking to gain..."
                rows={4}
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                className="border-2 focus:border-[#008C95]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentKnowledge">Current Knowledge Level</Label>
              <Select
                value={formData.currentKnowledge}
                onValueChange={(val) =>
                  val && setFormData((prev) => ({ ...prev, currentKnowledge: val }))
                }
              >
                <SelectTrigger className="border-2">
                  <SelectValue placeholder="Select your current level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner - New to this topic</SelectItem>
                  <SelectItem value="intermediate">Intermediate - Some experience</SelectItem>
                  <SelectItem value="advanced">Advanced - Looking for deep dive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="groupTraining"
                  checked={formData.groupTraining}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, groupTraining: checked === true }))
                  }
                />
                <Label htmlFor="groupTraining" className="text-sm">
                  This is a group training request (for my team)
                </Label>
              </div>

              {formData.groupTraining && (
                <div className="space-y-2 ml-6">
                  <Label htmlFor="attendees">Estimated number of attendees</Label>
                  <Input
                    id="attendees"
                    type="number"
                    placeholder="e.g., 10"
                    value={formData.attendees}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, attendees: e.target.value }))
                    }
                    className="border-2 focus:border-[#008C95] w-32"
                  />
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <Button variant="outline" type="button" asChild>
            <Link href="/learning">Cancel</Link>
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
                <GraduationCap className="mr-2 h-4 w-4" />
                Submit Request
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
