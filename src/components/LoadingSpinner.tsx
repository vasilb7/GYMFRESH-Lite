'use client';

import React from 'react';

interface LoadingSpinnerProps {
  /** 'light' inverts the charcoal stroke to crisp white on dark buttons; 'dark' keeps it dark charcoal on light buttons. */
  tone?: 'light' | 'dark';
  sizeClass?: string;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  tone = 'light',
  sizeClass = 'w-4 h-4',
  className = '',
}) => {
  const toneFilter = tone === 'light' ? 'brightness-0 invert' : '';

  return (
    <img
      src="/assets/icons/svg/loader.svg"
      alt=""
      aria-hidden="true"
      className={`${sizeClass} shrink-0 select-none pointer-events-none ${toneFilter} ${className}`.trim()}
    />
  );
};
