'use client';

import React from 'react';
import { ProductBadgeDescriptor } from '@/lib/productBadges';

interface ProductBadgeStackProps {
  badges: ProductBadgeDescriptor[];
  className?: string;
}

export const ProductBadgeStack: React.FC<ProductBadgeStackProps> = ({
  badges,
  className = '',
}) => {
  if (badges.length === 0) return null;

  return (
    <div
      className={`flex flex-col items-start gap-1 pointer-events-none select-none ${className}`.trim()}
    >
      {badges.map((badge) => {
        if (badge.tone === 'red') {
          return (
            <span
              key={badge.id}
              className="bg-[#C81E24] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.06em] px-2.5 sm:px-3 py-1 rounded-none inline-flex items-center leading-tight shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
            >
              {badge.label}
            </span>
          );
        }

        return (
          <span
            key={badge.id}
            className="bg-white text-[#18181B] border-y border-r border-zinc-200/80 text-[11px] sm:text-xs font-medium px-2.5 sm:px-3 py-1 rounded-none inline-flex items-center gap-1.5 leading-tight shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
          >
            {badge.icon === 'heart' && (
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#E11D48] shrink-0"
              >
                <path d="M9.653 16.915l-.005-.003-.019-.01a20.759 20.759 0 01-1.162-.682 22.045 22.045 0 01-2.582-1.9C4.045 12.733 2 10.352 2 7.5a4.5 4.5 0 018-2.828A4.5 4.5 0 0118 7.5c0 2.852-2.044 5.233-3.885 6.82a22.049 22.049 0 01-3.744 2.582l-.019.01-.005.003h-.002a.739.739 0 01-.69.001l-.002-.001z" />
              </svg>
            )}
            {badge.icon === 'ok' && (
              <span aria-hidden="true" className="text-[12px] leading-none shrink-0">
                👌
              </span>
            )}
            <span>{badge.label}</span>
          </span>
        );
      })}
    </div>
  );
};
