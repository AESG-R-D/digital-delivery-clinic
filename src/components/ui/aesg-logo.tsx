'use client';

// AESG Logo Component
// Using official AESG brand logo
// Circle colors: Teal #008C95, Yellow #F2A900, Red #E94E1B, Purple #6B2D5B
// Text: Gray #343741

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface AESGLogoProps {
  variant?: 'full' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showSubtitle?: boolean;
}

const sizeConfig = {
  sm: { width: 80, height: 24, iconSize: 24 },
  md: { width: 120, height: 36, iconSize: 32 },
  lg: { width: 150, height: 45, iconSize: 40 },
  xl: { width: 180, height: 54, iconSize: 48 },
};

// SVG Icon matching the AESG circle logo
function AESGCircleIcon({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }) {
  const iconSize = sizeConfig[size].iconSize;

  return (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* AESG Circle Logo - Four colored segments */}
      {/* Teal segment (top-left, ~90 degrees) */}
      <path
        d="M50 10 A40 40 0 0 1 90 50"
        stroke="#008C95"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      {/* Yellow segment (top-right, ~90 degrees) */}
      <path
        d="M90 50 A40 40 0 0 1 50 90"
        stroke="#F2A900"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      {/* Red/Orange segment (bottom-right, ~90 degrees) */}
      <path
        d="M50 90 A40 40 0 0 1 10 50"
        stroke="#E94E1B"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      {/* Purple segment (bottom-left, ~90 degrees) */}
      <path
        d="M10 50 A40 40 0 0 1 50 10"
        stroke="#6B2D5B"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

// Full AESG Logo with image
export function AESGLogo({ variant = 'full', size = 'md', className, showSubtitle = true }: AESGLogoProps) {
  const config = sizeConfig[size];

  if (variant === 'icon') {
    return <AESGCircleIcon size={size} className={className} />;
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Image
        src="/images/aesg-logo.png"
        alt="AESG"
        width={config.width}
        height={config.height}
        className="object-contain"
        priority
      />
      {showSubtitle && size !== 'sm' && (
        <div className="flex flex-col border-l border-current/20 pl-2 ml-1">
          <span className="text-[0.7em] font-medium tracking-wide leading-tight opacity-90">
            Digital Delivery
          </span>
          <span className="text-[0.55em] tracking-wider opacity-70 leading-tight">
            Clinic
          </span>
        </div>
      )}
    </div>
  );
}

// White version for dark backgrounds - using inverted filter
export function AESGLogoWhite({ size = 'md', className, showSubtitle = false }: Omit<AESGLogoProps, 'variant'>) {
  const config = sizeConfig[size];

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <AESGCircleIcon size={size} />
      <span className="font-bold text-white tracking-tight" style={{ fontSize: config.height * 0.6 }}>
        AESG
      </span>
      {showSubtitle && size !== 'sm' && (
        <div className="flex flex-col border-l border-white/30 pl-2 ml-1">
          <span className="text-[0.7em] font-medium tracking-wide leading-tight text-white/90">
            Digital Delivery
          </span>
          <span className="text-[0.55em] tracking-wider text-white/70 leading-tight">
            Clinic
          </span>
        </div>
      )}
    </div>
  );
}

// Standalone icon export
export { AESGCircleIcon as AESGIcon };
