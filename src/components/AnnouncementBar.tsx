'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { useStore } from '@/context/StoreContext';

const ANNOUNCEMENT_LINKS: string[] = [
  '#pro-upgrade',
  '#featured-drops',
  '#new-arrivals',
  '#softsense-collection',
  '#pro-upgrade',
];

const DISPLAY_DURATION_MS = 3200;
const ROLL_DURATION_MS = 500;

export const AnnouncementBar: React.FC = () => {
  const { formatPrice, notifyProFeature, t } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisChange = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  const items = t.announcement.messages.map((text, idx) => ({
    text: text.replace(
      '{amount}',
      formatPrice(siteConfig.commerce.freeShippingThreshold)
    ),
    href: ANNOUNCEMENT_LINKS[idx] || '#pro-upgrade',
  }));

  const shouldPause = isPaused || isHovered || isTabHidden;

  useEffect(() => {
    if (!siteConfig.announcement.enabled || items.length <= 1) return;

    if (shouldPause) {
      if (isRolling) {
        setIsRolling(false);
      }
      return;
    }

    if (!isRolling) {
      const waitTimer = setTimeout(() => setIsRolling(true), DISPLAY_DURATION_MS);
      return () => clearTimeout(waitTimer);
    }

    const rollTimer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
      setIsRolling(false);
    }, ROLL_DURATION_MS);

    return () => clearTimeout(rollTimer);
  }, [isRolling, shouldPause, items.length]);

  if (!siteConfig.announcement.enabled || items.length === 0) {
    return null;
  }

  const safeIndex = activeIndex % items.length;
  const currentItem = items[safeIndex] || items[0];
  const nextIndex = (safeIndex + 1) % items.length;
  const nextItem = items[nextIndex] || items[0];

  const linkClassName =
    'inline-block text-[11px] sm:text-xs font-semibold tracking-wider sm:tracking-[0.16em] uppercase text-white text-center underline underline-offset-[5px] decoration-1 hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-1 focus-visible:ring-white px-2';

  const handleBannerLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === '#pro-upgrade') {
      e.preventDefault();
      notifyProFeature();
    }
  };

  return (
    <div
      role="region"
      aria-label={t.announcement.ariaLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full h-[60px] bg-black text-white flex items-center justify-center px-12 sm:px-16 relative z-20 overflow-hidden"
    >
      <div className="relative w-full max-w-4xl h-full overflow-hidden">
        {isRolling ? (
          <>
            <div
              key={`out-${safeIndex}`}
              className="absolute inset-0 flex items-center justify-center announcement-slot-out"
            >
              <Link href={currentItem.href} prefetch={false} onClick={(e) => handleBannerLinkClick(e, currentItem.href)} className={linkClassName}>
                {currentItem.text}
              </Link>
            </div>
            <div
              key={`in-${nextIndex}`}
              className="absolute inset-0 flex items-center justify-center announcement-slot-in"
            >
              <Link href={nextItem.href} prefetch={false} onClick={(e) => handleBannerLinkClick(e, nextItem.href)} className={linkClassName}>
                {nextItem.text}
              </Link>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Link href={currentItem.href} prefetch={false} onClick={(e) => handleBannerLinkClick(e, currentItem.href)} className={linkClassName}>
              {currentItem.text}
            </Link>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label={isPaused ? t.announcement.playAria : t.announcement.pauseAria}
        aria-pressed={isPaused}
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:opacity-75 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
      >
        {isPaused ? (
          <svg
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
            className="w-3.5 h-3.5"
          >
            <path d="M4 2.5v11l9-5.5-9-5.5Z" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
            className="w-3.5 h-3.5"
          >
            <rect x="3.5" y="2.5" width="3" height="11" />
            <rect x="9.5" y="2.5" width="3" height="11" />
          </svg>
        )}
      </button>
    </div>
  );
};
