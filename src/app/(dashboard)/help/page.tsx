'use client';

// AESG Digital Delivery Clinic - Help & Resources
// ═══════════════════════════════════════════════════════════════════

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  BookOpen,
  MessageCircle,
  Video,
  FileText,
  Search,
  ExternalLink,
  Mail,
  Phone,
} from 'lucide-react';
import Link from 'next/link';

const quickLinks = [
  {
    title: 'Getting Started Guide',
    description: 'Learn how to use the Digital Delivery Clinic',
    icon: BookOpen,
    href: '/learning',
  },
  {
    title: 'Video Tutorials',
    description: 'Watch step-by-step tutorials',
    icon: Video,
    href: '/learning',
  },
  {
    title: 'Documentation',
    description: 'Browse technical documentation',
    icon: FileText,
    href: '/learning',
  },
  {
    title: 'Book Consultation',
    description: 'Schedule a 1:1 session with an expert',
    icon: MessageCircle,
    href: '/consultations/book',
  },
];

const faqs = [
  {
    question: 'How do I submit a support ticket?',
    answer: 'Navigate to the Support page and click "New Ticket". Fill in the required fields including the issue description and impact assessment. Our intelligent routing system will assign your ticket to the most appropriate specialist.',
  },
  {
    question: 'What is the typical response time?',
    answer: 'Critical issues are addressed within 1 hour during business hours. High priority tickets within 4 hours, medium within 1 business day, and low priority within 2 business days.',
  },
  {
    question: 'How do I request access to an add-in?',
    answer: 'Visit the Add-in Studio page, browse the available tools, and click "Request Access" on the add-in you need. Your request will be reviewed by your team lead and the DD team.',
  },
  {
    question: 'Can I book a training session for my team?',
    answer: 'Yes! You can request group training through the Learning page. Click "Request Training" and specify the topic and number of attendees.',
  },
];

export default function HelpPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-[#343741]">Help & Resources</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Find answers, tutorials, and support resources for the Digital Delivery Clinic
        </p>

        {/* Search */}
        <div className="relative max-w-md mx-auto mt-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search help articles..."
            className="pl-10 h-12 text-lg border-2 focus:border-[#008C95]"
          />
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Card key={link.title} className="hover:border-[#008C95] transition-colors cursor-pointer">
              <Link href={link.href}>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#008C95]/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-[#008C95]" />
                  </div>
                  <h3 className="font-semibold text-[#343741] mb-1">{link.title}</h3>
                  <p className="text-sm text-muted-foreground">{link.description}</p>
                </CardContent>
              </Link>
            </Card>
          );
        })}
      </div>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>Quick answers to common questions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b last:border-0 pb-4 last:pb-0">
              <h4 className="font-semibold text-[#343741] mb-2">{faq.question}</h4>
              <p className="text-sm text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Contact */}
      <Card className="bg-[#343741] text-white">
        <CardContent className="p-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold mb-4">Still Need Help?</h3>
              <p className="text-white/80 mb-6">
                Our Digital Delivery team is here to help. Reach out through any of these channels:
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#008C95]" />
                  <span>digital.delivery@aesg.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-[#008C95]" />
                  <span>+971 4 123 4567 (ext. 200)</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center items-start md:items-end gap-4">
              <Button
                size="lg"
                className="bg-[#008C95] hover:bg-[#006b72]"
                asChild
              >
                <Link href="/support/new">
                  Submit a Ticket
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
                asChild
              >
                <Link href="/consultations/book">
                  Book Consultation
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
