'use client';

// Simple native select component to avoid base-ui context issues
import * as React from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface SimpleSelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  children: React.ReactNode;
}

interface SimpleSelectItemProps {
  value: string;
  children: React.ReactNode;
}

export function SimpleSelect({
  value,
  onValueChange,
  placeholder,
  className,
  children,
}: SimpleSelectProps) {
  return (
    <div className="relative">
      <select
        value={value || ''}
        onChange={(e) => onValueChange?.(e.target.value)}
        className={cn(
          'flex h-9 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none pr-8',
          className
        )}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50 pointer-events-none" />
    </div>
  );
}

export function SimpleSelectItem({ value, children }: SimpleSelectItemProps) {
  return <option value={value}>{children}</option>;
}
