'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useStore } from '@/context/StoreContext';

// Strictly 3:4 portrait images (1440x1929, ratio = 0.7465 ≈ 3/4) so zero faces/shoulders are clipped
const TRUST_COLLAGE_FRAMES = [
  {
    id: 'collage-1',
    src: '/assets/landing-page/7.webp',
    alt: 'Studio pattern crafting session',
    offsetClass: 'sm:translate-y-0',
  },
  {
    id: 'collage-2',
    src: '/assets/landing-page/6.webp',
    alt: 'Minimal monochrome athlete form',
    offsetClass: 'sm:translate-y-5',
  },
  {
    id: 'collage-3',
    src: '/assets/landing-page/5.webp',
    alt: 'Seamless knit fabric texture study',
    offsetClass: 'sm:-translate-y-2',
  },
  {
    id: 'collage-4',
    src: '/assets/landing-page/4.webp',
    alt: 'Studio mobility and balance training',
    offsetClass: 'sm:translate-y-4',
  },
  {
    id: 'collage-5',
    src: '/assets/about/story/3.jpg',
    alt: 'Strength studio equipment and gear',
    offsetClass: 'sm:translate-y-0',
  },
  {
    id: 'collage-6',
    src: '/assets/landing-page/1.webp',
    alt: 'Heavy lifting silhouette in studio light',
    offsetClass: 'sm:translate-y-4',
  },
  {
    id: 'collage-7',
    src: '/assets/landing-page/2.webp',
    alt: 'Athlete focus between sets',
    offsetClass: 'sm:-translate-y-1',
  },
  {
    id: 'collage-8',
    src: '/assets/landing-page/3.webp',
    alt: 'Precision performance apparel studio',
    offsetClass: 'sm:translate-y-4',
  },
];

export const TrustProcessCollage: React.FC = () => {
  const { t } = useStore();
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollShiftPx, setScrollShiftPx] = useState<number>(0);

  // Subtle GPU-composited vertical sink into the bottom fade mask on scroll
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // 0 as section enters viewport bottom -> 1 as bottom exits above footer
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      // Move downward smoothly (-12px -> +44px) so lower frames sink gradually into the bottom mask
      setScrollShiftPx(Math.round((-12 + progress * 56) * 10) / 10);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label={t.home.trustProcessQuote}
      className="relative w-full bg-white pt-10 sm:pt-16 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Vertical fade mask wrapping the entire collage so images dissolve seamlessly at the bottom */}
      <div className="relative select-none">
        <div
          className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-14"
          style={{
            maskImage: 'linear-gradient(to bottom, black 58%, rgba(0,0,0,0.65) 78%, transparent 98%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 58%, rgba(0,0,0,0.65) 78%, transparent 98%)',
          }}
        >
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 lg:gap-12 items-start will-change-transform"
            style={{ transform: `translate3d(0, ${scrollShiftPx}px, 0)` }}
          >
            {TRUST_COLLAGE_FRAMES.map((frame) => (
              <figure
                key={frame.id}
                className={`relative w-full aspect-[3/4] bg-transparent overflow-hidden m-0 ${frame.offsetClass}`}
              >
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 1023px) 46vw, 24vw"
                  className="object-cover object-top grayscale contrast-[1.06]"
                />
              </figure>
            ))}
          </div>
        </div>

        {/* Bottom white fade mask dissolving lower frames cleanly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-white via-white/95 to-transparent"
        />
      </div>

      {/* Selectable centered quote + static Mobile App button directly underneath */}
      <div className="relative z-10 -mt-5 sm:-mt-7 flex flex-col items-center justify-center px-4">
        <p className="max-w-xl text-center text-sm sm:text-base font-medium text-[#18181b] tracking-[0.01em] leading-relaxed select-text">
          {t.home.trustProcessQuote}
        </p>

        <button
          type="button"
          aria-label="Gymfresh Mobile App"
          className="mt-5 sm:mt-6 inline-flex items-center justify-center bg-transparent border-0 p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          <Image
            src="/assets/mobile-app.webp"
            alt="Gymfresh Mobile App"
            width={1500}
            height={1500}
            className="w-[265px] sm:w-[270px] h-auto object-contain select-none"
          />
        </button>
      </div>
    </section>
  );
};
