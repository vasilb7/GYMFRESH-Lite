'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

interface ExclusiveShowcaseProps {
  onAddToCart?: (product: any, color?: string) => void;
}

export const ExclusiveShowcase: React.FC<ExclusiveShowcaseProps> = () => {
  const { t } = useStore();
  const [currentViewIndex, setCurrentViewIndex] = useState(0);

  const views = [
    {
      id: 'exclusive-front',
      image: '/assets/shop/women-bodysuit-z9/front.jpg',
      alt: t.home.exclusiveFrontAlt,
    },
    {
      id: 'exclusive-back',
      image: '/assets/shop/women-bodysuit-z9/back.jpg',
      alt: t.home.exclusiveBackAlt,
    },
  ];

  const handlePrev = () => {
    setCurrentViewIndex((prev) => (prev === 0 ? views.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentViewIndex((prev) => (prev === views.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="exclusive" className="w-full max-w-7xl mx-auto py-8 sm:py-12 px-4 sm:px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 border border-zinc-200/90 bg-white overflow-hidden rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.04)]">
        <div className="flex flex-col justify-between items-center py-8 sm:py-12 px-4 sm:px-8 bg-white relative min-h-[460px] sm:min-h-[520px]">
          <div className="flex flex-col items-center text-center space-y-2">
            <div
              className="flex items-center justify-center text-black"
              aria-hidden="true"
            >
              <span className="text-xl sm:text-2xl font-black tracking-tight uppercase">
                GYMFRESH
              </span>
            </div>

            <h2 className="text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-black">
              {t.home.exclusiveHeading}
            </h2>
          </div>

          <div className="relative w-full max-w-[340px] sm:max-w-[380px] flex items-center justify-center my-auto py-4">
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute -left-3 sm:-left-5 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 border border-zinc-200 shadow-md flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors focus:outline-none cursor-pointer"
            >
              <ChevronLeft size={24} strokeWidth={2} />
            </button>

            <div className="w-full aspect-[3/4] flex items-center justify-center relative select-none">
              <Image
                src={views[currentViewIndex].image}
                alt={views[currentViewIndex].alt}
                fill
                sizes="(max-width: 767px) 340px, 380px"
                className="object-contain"
              />
            </div>

            <button
              onClick={handleNext}
              aria-label="Next image"
              className="absolute -right-3 sm:-right-5 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 border border-zinc-200 shadow-md flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors focus:outline-none cursor-pointer"
            >
              <ChevronRight size={24} strokeWidth={2} />
            </button>
          </div>

          <div className="flex items-center gap-2.5 pt-2 pb-1">
            {views.map((v, i) => (
              <button
                key={v.id}
                onClick={() => setCurrentViewIndex(i)}
                aria-label={`Switch to image ${i + 1}`}
                className={`transition-all rounded-full cursor-pointer ${
                  currentViewIndex === i
                    ? 'w-7 h-2.5 bg-black'
                    : 'w-2.5 h-2.5 bg-zinc-300 hover:bg-zinc-400'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative w-full h-full min-h-[380px] md:min-h-full bg-zinc-100 overflow-hidden">
          <Image
            src="/assets/banners/shop_promo/homepage_footer.jpg"
            alt={t.home.exclusiveModelAlt}
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover object-top filter contrast-[1.03]"
          />
        </div>
      </div>
    </section>
  );
};
