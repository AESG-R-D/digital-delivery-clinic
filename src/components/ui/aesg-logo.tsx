'use client';

// AESG Logo Component
// Based on official AESG brand guidelines
// Colors: Green #008C95, Gray #343741, White #FFFFFF

import { cn } from '@/lib/utils';

interface AESGLogoProps {
  variant?: 'full' | 'icon' | 'text';
  color?: 'color' | 'white' | 'gray';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses = {
  sm: { icon: 'h-6 w-6', text: 'text-sm', gap: 'gap-1.5' },
  md: { icon: 'h-8 w-8', text: 'text-base', gap: 'gap-2' },
  lg: { icon: 'h-10 w-10', text: 'text-lg', gap: 'gap-2.5' },
  xl: { icon: 'h-12 w-12', text: 'text-xl', gap: 'gap-3' },
};

const colorClasses = {
  color: {
    primary: '#008C95',
    secondary: '#343741',
    text: 'text-[#343741]',
  },
  white: {
    primary: '#FFFFFF',
    secondary: '#FFFFFF',
    text: 'text-white',
  },
  gray: {
    primary: '#343741',
    secondary: '#343741',
    text: 'text-[#343741]',
  },
};

// AESG Icon - Abstract geometric mark
function AESGIcon({ color = 'color', size = 'md', className }: Omit<AESGLogoProps, 'variant'>) {
  const colors = colorClasses[color];
  const sizes = sizeClasses[size];

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizes.icon, className)}
    >
      {/* AESG stylized icon - represents sustainability and architecture */}
      <rect width="48" height="48" rx="8" fill={colors.primary} />
      <path
        d="M12 36V18L24 10L36 18V36"
        stroke={color === 'color' ? '#FFFFFF' : colors.primary === '#FFFFFF' ? '#008C95' : '#FFFFFF'}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M18 36V26H30V36"
        stroke={color === 'color' ? '#FFFFFF' : colors.primary === '#FFFFFF' ? '#008C95' : '#FFFFFF'}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle
        cx="24"
        cy="21"
        r="3"
        fill={color === 'color' ? '#FFFFFF' : colors.primary === '#FFFFFF' ? '#008C95' : '#FFFFFF'}
      />
    </svg>
  );
}

// Full AESG Logo with text
export function AESGLogo({ variant = 'full', color = 'color', size = 'md', className }: AESGLogoProps) {
  const colors = colorClasses[color];
  const sizes = sizeClasses[size];

  if (variant === 'icon') {
    return <AESGIcon color={color} size={size} className={className} />;
  }

  if (variant === 'text') {
    return (
      <span className={cn('font-bold tracking-tight', sizes.text, colors.text, className)}>
        AESG
      </span>
    );
  }

  return (
    <div className={cn('flex items-center', sizes.gap, className)}>
      <AESGIcon color={color} size={size} />
      <div className="flex flex-col">
        <span
          className={cn('font-bold tracking-tight leading-tight', sizes.text)}
          style={{ color: colors.secondary }}
        >
          AESG
        </span>
        {size !== 'sm' && (
          <span
            className="text-[0.65em] tracking-wide opacity-80 leading-tight"
            style={{ color: colors.secondary }}
          >
            Digital Delivery
          </span>
        )}
      </div>
    </div>
  );
}

// Standalone icon export
export { AESGIcon };
