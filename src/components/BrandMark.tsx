import React from 'react';

interface BrandMarkProps {
  variant?: 'default' | 'compact' | 'footer';
  className?: string;
}

export function SchedBookrSymbol({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <ellipse cx="14.2" cy="8.2" rx="5.2" ry="2.5" transform="rotate(38 14.2 8.2)" fill="#FFFFFF" />
      <ellipse cx="12" cy="16.5" rx="7.5" ry="3.7" fill="#FFFFFF" />
    </svg>
  );
}

export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'default', className = '' }) => {
  if (variant === 'footer') {
    return (
      <span className={`inline-flex items-center gap-md ${className}`}>
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/15 shrink-0">
          <SchedBookrSymbol size={22} />
        </span>
        <span className="font-headline text-title-lg text-white">SchedBookr</span>
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-sm ${className}`}>
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-navy text-white shrink-0">
          <SchedBookrSymbol size={18} />
        </span>
        <span className="font-headline text-title-md text-on-surface">SchedBookr</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-sm ${className}`}>
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary-navy text-white shrink-0">
        <SchedBookrSymbol size={20} />
      </span>
      <span className="font-headline text-title-lg text-on-surface tracking-tight">SchedBookr</span>
    </span>
  );
};
