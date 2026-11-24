'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import type { Dictionary } from '@/lib/i18n';

type CategoryLabelKey = keyof Dictionary['home']['exploreCategoryLabels'];

interface CategorySlideItem {
  id: string;
  href: string;
  image: string;
  labelKey: CategoryLabelKey;
}

const CATEGORY_SLIDES: CategorySlideItem[] = [
  {
    id: 'cat-slide-leggings',
    href: '#featured-drops',
    image: '/assets/categories/leggings-bottoms.jpg',
    labelKey: 'leggings',
  },
  {
    id: 'cat-slide-bras',
    href: '#featured-drops',
    image: '/assets/categories/bras.webp',
    labelKey: 'bras',
  },
  {
    id: 'cat-slide-hoodies',
    href: '#softsense-collection',
    image: '/assets/categories/hoodies-sweatshirts.jpg',
    labelKey: 'hoodies',
  },
  {
    id: 'cat-slide-sets',
    href: '#softsense-collection',
    image: '/assets/banners/how_do_you_train/women/promo-models-1.jpg',
    labelKey: 'sets',
  },
  {
    id: 'cat-slide-shorts',
    href: '#new-arrivals',
    image: '/assets/categories/shorts.webp',
    labelKey: 'shorts',
  },
  {
    id: 'cat-slide-tees',
    href: '#new-arrivals',
    image: '/assets/categories/tees.jpg',
    labelKey: 'tees',
  },
  {
    id: 'cat-slide-outerwear',
    href: '#trending-now',
    image: '/assets/banners/how_do_you_train/men/promo-models-1.webp',
    labelKey: 'outerwear',
  },
];

const BASE_COUNT = CATEGORY_SLIDES.length;
// 5x buffer allows continuous unidirectional spinning in either direction with silent recentering onTransitionEnd
const RING_SLIDES = [
  ...CATEGORY_SLIDES,
  ...CATEGORY_SLIDES,
  ...CATEGORY_SLIDES,
  ...CATEGORY_SLIDES,
  ...CATEGORY_SLIDES,
];
const CENTER_BAND_START = BASE_COUNT * 2;
const CENTER_BAND_END = BASE_COUNT * 3;

export const ExploreCategoriesSlider: React.FC = () => {
  const { localeHref, t } = useStore();
  const [activeIndex, setActiveIndex] = useState<number>(CENTER_BAND_START + 2);
  const [enableTransition, setEnableTransition] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [manualTick, setManualTick] = useState<number>(0);
  const [dragDeltaPx, setDragDeltaPx] = useState<number>(0);

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const isHorizontalSwipeRef = useRef<boolean | null>(null);
  const suppressClickRef = useRef<boolean>(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const recenterIfNeeded = useCallback((idx: number) => {
    if (idx >= CENTER_BAND_END || idx < CENTER_BAND_START) {
      setEnableTransition(false);
      setActiveIndex((((idx % BASE_COUNT) + BASE_COUNT) % BASE_COUNT) + CENTER_BAND_START);
    }
  }, []);

  const stepBy = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => {
        const next = prev + delta;
        // Safety guard against extreme rapid clicks reaching physical ring boundaries
        if (next >= RING_SLIDES.length - 3 || next <= 2) {
          setEnableTransition(false);
          const safeMid = (((prev % BASE_COUNT) + BASE_COUNT) % BASE_COUNT) + CENTER_BAND_START;
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setEnableTransition(true);
              setActiveIndex(safeMid + delta);
            });
          });
          return safeMid;
        }
        setEnableTransition(true);
        return next;
      });
    },
    []
  );

  const handleManualStep = (delta: number) => {
    stepBy(delta);
    setManualTick((prev) => prev + 1);
  };

  // Re-enable CSS transition automatically right after silent index recenter
  useEffect(() => {
    if (!enableTransition) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setEnableTransition(true));
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [enableTransition]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || isPaused) return;
    const id = setInterval(() => stepBy(1), 3200);
    return () => clearInterval(id);
  }, [stepBy, isPaused, manualTick]);

  // Mobile: 76vw matching WAIT THERE'S MORE... cards; Desktop: 20% (5 cards across edge-to-edge viewport)
  const stepPct = isMobile ? 76 : 20;
  const translatePct = 50 - stepPct * 0.5 - activeIndex * stepPct;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    isHorizontalSwipeRef.current = null;
    suppressClickRef.current = false;
    setIsPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = e.touches[0].clientX - touchStartXRef.current;
    const dy = e.touches[0].clientY - touchStartYRef.current;

    if (isHorizontalSwipeRef.current === null) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        isHorizontalSwipeRef.current = Math.abs(dx) >= Math.abs(dy);
      }
    }

    if (isHorizontalSwipeRef.current) {
      suppressClickRef.current = true;
      setDragDeltaPx(dx);
    }
  };

  const handleTouchEnd = () => {
    if (isHorizontalSwipeRef.current && Math.abs(dragDeltaPx) > 40) {
      handleManualStep(dragDeltaPx < 0 ? 1 : -1);
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    isHorizontalSwipeRef.current = null;
    setDragDeltaPx(0);
    setIsPaused(false);
    if (suppressClickRef.current) {
      setTimeout(() => {
        suppressClickRef.current = false;
      }, 80);
    }
  };

  return (
    <section
      aria-label={t.home.exploreMoreCategories}
      className="w-full py-10 sm:py-16 bg-white overflow-hidden"
    >
      {/* Centered Header + Centered Prev/Next Controls directly underneath */}
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 mb-6 sm:mb-9 flex flex-col items-center text-center">
        <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-[#111111]">
          {t.home.exploreMoreCategories}
        </h2>

        <div className="flex items-center justify-center gap-2 mt-3 text-zinc-800">
          <button
            type="button"
            onClick={() => handleManualStep(-1)}
            aria-label="Previous category"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-zinc-100 hover:text-black transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <ChevronLeft size={20} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => handleManualStep(1)}
            aria-label="Next category"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-zinc-100 hover:text-black transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <ChevronRight size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Edge-to-edge swipeable viewport with subtle narrow left/right mask */}
      <div
        className="relative w-full overflow-hidden py-4 sm:py-5 touch-pan-y"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 3.5%, black 96.5%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 3.5%, black 96.5%, transparent 100%)',
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <div
          className={`flex items-center ${
            dragDeltaPx === 0 && enableTransition ? 'transition-transform duration-700 ease-out' : ''
          }`}
          style={{ transform: `translate3d(calc(${translatePct}% + ${dragDeltaPx}px), 0, 0)` }}
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget && e.propertyName === 'transform') {
              recenterIfNeeded(activeIndex);
            }
          }}
        >
          {RING_SLIDES.map((slide, idx) => {
            const dist = Math.abs(idx - activeIndex);
            const isCenter = dist === 0;
            const isNear = dist === 1;

            return (
              <div
                key={`${slide.id}-${idx}`}
                className="shrink-0 px-2 sm:px-2.5"
                style={{ width: `${stepPct}%` }}
              >
                <Link
                  href="#featured-drops"
                  aria-label={t.home.exploreCategoryLabels[slide.labelKey]}
                  onClick={(e) => {
                    if (suppressClickRef.current) e.preventDefault();
                  }}
                  className={`relative block w-full aspect-[3/4] overflow-hidden bg-zinc-900 select-none ${
                    enableTransition ? 'transition-transform duration-700 ease-out' : ''
                  } ${
                    isCenter
                      ? 'scale-[1.05] opacity-100 z-10'
                      : isNear
                        ? 'scale-[0.95] opacity-95'
                        : 'scale-[0.90] opacity-80'
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={t.home.exploreCategoryLabels[slide.labelKey]}
                    fill
                    unoptimized
                    sizes="(max-width: 767px) 78vw, 24vw"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/35"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                    <span className="w-7 h-[1.5px] bg-white/85 mb-3.5" aria-hidden="true" />
                    <span className="text-lg sm:text-xl lg:text-[22px] font-extrabold uppercase tracking-[0.14em] text-white leading-tight max-w-[14ch] drop-shadow-sm">
                      {t.home.exploreCategoryLabels[slide.labelKey]}
                    </span>
                    <span className="w-7 h-[1.5px] bg-white/85 mt-3.5" aria-hidden="true" />
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
