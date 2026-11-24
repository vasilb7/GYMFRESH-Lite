'use client';

import React, { useEffect, useState } from 'react';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Navbar, NavbarProps } from '@/components/Navbar';
import { useStore } from '@/context/StoreContext';

const HEADER_HEIGHT_MOBILE_PX = 150;
const HEADER_HEIGHT_DESKTOP_PX = 155;

export const StoreHeader: React.FC<Omit<NavbarProps, 'isSticky' | 'isAuthenticated'>> = (props) => {
  const { isMenuOpen, setIsMenuOpen, notifyProFeature } = useStore();
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      setIsHidden(false);
      document.documentElement.classList.remove('header-hidden');
      window.dispatchEvent(new CustomEvent('gymfresh:header-visibility', { detail: { hidden: false } }));
    }
  }, [isMenuOpen]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let lastScrollY = window.scrollY || window.pageYOffset || 0;
    let accumulatedDelta = 0;
    let rafId: number | null = null;
    let hiddenState = false;

    const applyHiddenState = (hidden: boolean) => {
      if (hidden === hiddenState) return;
      hiddenState = hidden;
      setIsHidden(hidden);
      document.documentElement.classList.toggle('header-hidden', hidden);
      window.dispatchEvent(new CustomEvent('gymfresh:header-visibility', { detail: { hidden } }));
    };

    document.documentElement.classList.remove('header-hidden');

    const updateOnScroll = () => {
      rafId = null;

      if (document.documentElement.classList.contains('modal-scroll-locked')) {
        lastScrollY = window.scrollY || window.pageYOffset || 0;
        return;
      }

      const currentY = Math.max(0, window.scrollY || window.pageYOffset || 0);
      const dy = currentY - lastScrollY;
      lastScrollY = currentY;

      if (currentY <= 40) {
        accumulatedDelta = 0;
        applyHiddenState(false);
        return;
      }

      if ((dy > 0 && accumulatedDelta < 0) || (dy < 0 && accumulatedDelta > 0)) {
        accumulatedDelta = 0;
      }
      accumulatedDelta += dy;

      const headerHeight =
        window.innerWidth >= 768 ? HEADER_HEIGHT_DESKTOP_PX : HEADER_HEIGHT_MOBILE_PX;

      if (accumulatedDelta > 10 && currentY > headerHeight) {
        accumulatedDelta = 0;
        applyHiddenState(true);
      } else if (accumulatedDelta < -8) {
        accumulatedDelta = 0;
        applyHiddenState(false);
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateOnScroll);
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      document.documentElement.classList.remove('header-hidden');
    };
  }, []);

  const handleRevealOnFocus = () => {
    if (!isHidden || typeof window === 'undefined') return;
    setIsHidden(false);
    document.documentElement.classList.remove('header-hidden');
    window.dispatchEvent(new CustomEvent('gymfresh:header-visibility', { detail: { hidden: false } }));
  };

  return (
    <div
      id="store-sticky-header"
      onFocusCapture={handleRevealOnFocus}
      className={`sticky top-0 z-50 w-full transition-transform duration-300 ease-out will-change-transform ${
        isHidden && !isMenuOpen ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <AnnouncementBar />
      <Navbar
        {...props}
        onOpenMenu={() => setIsMenuOpen((prev) => !prev)}
        onOpenUser={props.onOpenUser ?? notifyProFeature}
        cartCount={props.cartCount}
        wishlistCount={props.wishlistCount}
        isSticky={false}
        isAuthenticated={false}
      />
    </div>
  );
};
