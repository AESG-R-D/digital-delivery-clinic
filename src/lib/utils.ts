// AESG Digital Delivery Clinic - Utility Functions
// ═══════════════════════════════════════════════════════════════════

// Re-export cn from shadcn's cn package
export { cn } from 'cn';

import { TicketPriority, TicketStatus, ContentType } from '@/types';

// ═══════════════════════════════════════════════════════════════════
// FORMATTING UTILITIES
// ═══════════════════════════════════════════════════════════════════

/**
 * Format a date to a readable string
 */
export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

/**
 * Format a date to include time
 */
export function formatDateTime(date: Date | string): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

/**
 * Format relative time (e.g., "2 hours ago", "3 days ago")
 */
export function formatRelativeTime(date: Date | string): string {
  const now = new Date();
  const d = new Date(date);
  const diffMs = now.getTime() - d.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);

  if (diffSec < 60) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  if (diffWeek < 4) return `${diffWeek}w ago`;
  if (diffMonth < 12) return `${diffMonth}mo ago`;
  return formatDate(date);
}

/**
 * Format duration in minutes to readable string
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

/**
 * Format file size
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

// ═══════════════════════════════════════════════════════════════════
// PRIORITY UTILITIES
// ═══════════════════════════════════════════════════════════════════

/**
 * Get priority display configuration
 */
export function getPriorityConfig(priority: TicketPriority) {
  const config = {
    [TicketPriority.CRITICAL]: {
      label: 'Critical',
      color: 'text-red-700',
      bgColor: 'bg-red-100',
      borderColor: 'border-red-200',
      dotColor: 'bg-red-500',
      icon: '🔴',
    },
    [TicketPriority.HIGH]: {
      label: 'High',
      color: 'text-orange-700',
      bgColor: 'bg-orange-100',
      borderColor: 'border-orange-200',
      dotColor: 'bg-orange-500',
      icon: '🟠',
    },
    [TicketPriority.MEDIUM]: {
      label: 'Medium',
      color: 'text-yellow-700',
      bgColor: 'bg-yellow-100',
      borderColor: 'border-yellow-200',
      dotColor: 'bg-yellow-500',
      icon: '🟡',
    },
    [TicketPriority.LOW]: {
      label: 'Low',
      color: 'text-green-700',
      bgColor: 'bg-green-100',
      borderColor: 'border-green-200',
      dotColor: 'bg-green-500',
      icon: '🟢',
    },
  };
  return config[priority];
}

// ═══════════════════════════════════════════════════════════════════
// STATUS UTILITIES
// ═══════════════════════════════════════════════════════════════════

/**
 * Get status display configuration
 */
export function getStatusConfig(status: TicketStatus) {
  const config = {
    [TicketStatus.SUBMITTED]: {
      label: 'Submitted',
      color: 'text-gray-700',
      bgColor: 'bg-gray-100',
      borderColor: 'border-gray-200',
    },
    [TicketStatus.ASSIGNED]: {
      label: 'Assigned',
      color: 'text-blue-700',
      bgColor: 'bg-blue-100',
      borderColor: 'border-blue-200',
    },
    [TicketStatus.IN_PROGRESS]: {
      label: 'In Progress',
      color: 'text-violet-700',
      bgColor: 'bg-violet-100',
      borderColor: 'border-violet-200',
    },
    [TicketStatus.WAITING_FOR_ENGINEER]: {
      label: 'Waiting for Engineer',
      color: 'text-amber-700',
      bgColor: 'bg-amber-100',
      borderColor: 'border-amber-200',
    },
    [TicketStatus.WAITING_FOR_EXTERNAL]: {
      label: 'Waiting for External',
      color: 'text-orange-700',
      bgColor: 'bg-orange-100',
      borderColor: 'border-orange-200',
    },
    [TicketStatus.ESCALATED]: {
      label: 'Escalated',
      color: 'text-red-700',
      bgColor: 'bg-red-100',
      borderColor: 'border-red-200',
    },
    [TicketStatus.RESOLVED]: {
      label: 'Resolved',
      color: 'text-emerald-700',
      bgColor: 'bg-emerald-100',
      borderColor: 'border-emerald-200',
    },
    [TicketStatus.CLOSED]: {
      label: 'Closed',
      color: 'text-gray-600',
      bgColor: 'bg-gray-100',
      borderColor: 'border-gray-200',
    },
  };
  return config[status];
}

// ═══════════════════════════════════════════════════════════════════
// CONTENT TYPE UTILITIES
// ═══════════════════════════════════════════════════════════════════

/**
 * Get content type display configuration
 */
export function getContentTypeConfig(type: ContentType) {
  const config = {
    [ContentType.VIDEO]: {
      label: 'Video',
      icon: '🎬',
      color: 'text-red-600',
    },
    [ContentType.ARTICLE]: {
      label: 'Article',
      icon: '📄',
      color: 'text-blue-600',
    },
    [ContentType.PDF]: {
      label: 'PDF',
      icon: '📕',
      color: 'text-orange-600',
    },
    [ContentType.PRESENTATION]: {
      label: 'Presentation',
      icon: '📊',
      color: 'text-yellow-600',
    },
    [ContentType.GUIDE]: {
      label: 'Guide',
      icon: '📘',
      color: 'text-indigo-600',
    },
    [ContentType.WORKSHOP]: {
      label: 'Workshop',
      icon: '🎓',
      color: 'text-purple-600',
    },
    [ContentType.DOCUMENTATION]: {
      label: 'Documentation',
      icon: '📚',
      color: 'text-teal-600',
    },
  };
  return config[type];
}

// ═══════════════════════════════════════════════════════════════════
// STRING UTILITIES
// ═══════════════════════════════════════════════════════════════════

/**
 * Generate initials from a name
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}

/**
 * Slugify a string
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

// ═══════════════════════════════════════════════════════════════════
// NUMBER UTILITIES
// ═══════════════════════════════════════════════════════════════════

/**
 * Generate a unique ticket number
 */
export function generateTicketNumber(sequence: number): string {
  return `TKT-${sequence.toString().padStart(4, '0')}`;
}

/**
 * Generate a unique automation request number
 */
export function generateAutomationNumber(sequence: number): string {
  return `AUT-${sequence.toString().padStart(4, '0')}`;
}

/**
 * Generate a unique consultation number
 */
export function generateConsultationNumber(sequence: number): string {
  return `CON-${sequence.toString().padStart(4, '0')}`;
}

/**
 * Calculate percentage
 */
export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

// ═══════════════════════════════════════════════════════════════════
// ARRAY UTILITIES
// ═══════════════════════════════════════════════════════════════════

/**
 * Group array by key
 */
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce(
    (groups, item) => {
      const groupKey = String(item[key]);
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(item);
      return groups;
    },
    {} as Record<string, T[]>
  );
}

/**
 * Remove duplicates from array
 */
export function unique<T>(array: T[]): T[] {
  return [...new Set(array)];
}

// ═══════════════════════════════════════════════════════════════════
// VALIDATION UTILITIES
// ═══════════════════════════════════════════════════════════════════

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Check if string is empty or whitespace
 */
export function isEmpty(value: string | null | undefined): boolean {
  return !value || value.trim().length === 0;
}
