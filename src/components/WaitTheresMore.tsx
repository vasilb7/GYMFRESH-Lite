'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MoreTabKey } from '@/data/mockEditorial';
import { getWaitTheresMoreData } from '@/services/editorialService';
import { useStore } from '@/context/StoreContext';

interface WaitTheresMoreProps {
  onSelectCategory?: (category: string) => void;
}

export const WaitTheresMore: React.FC<WaitTheresMoreProps> = ({ onSelectCategory }) => {
  const { locale, t } = useStore();
  const [activeTab, setActiveTab] = useState<MoreTabKey>('guides');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const { tabs, cardsByTab } = getWaitTheresMoreData(locale);
  const cards = cardsByTab[activeTab];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
      const step = isDesktop ? (container.clientWidth - 48) / 3 + 24 : container.clientWidth * 0.78;
      if (container.scrollLeft - step < 20) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: -step, behavior: 'smooth' });
      }
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
      const step = isDesktop ? (container.clientWidth - 48) / 3 + 24 : container.clientWidth * 0.78;
      container.scrollBy({ left: step, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full max-w-[1640px] mx-auto py-10 sm:py-16 px-4 sm:px-6 md:px-8 lg:px-12 font-['Nunito',sans-serif]">
      <div className="flex items-end justify-between mb-5 sm:mb-7 gap-4">
        <div>
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-black">
            {t.home.waitTheresMoreHeading}
          </h2>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    scrollContainerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                  }}
                  className={`py-2 px-5 sm:px-6 text-xs sm:text-[13px] font-bold uppercase tracking-wider rounded-none transition-colors cursor-pointer focus:outline-none ${
                    isActive
                      ? 'bg-black text-white border border-black'
                      : 'bg-[#f0f0f1] text-zinc-600 border border-transparent hover:text-black'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 text-zinc-800 shrink-0">
          <button
            type="button"
            onClick={scrollLeft}
            aria-label="Previous selection"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-zinc-100 hover:text-black transition-colors cursor-pointer focus:outline-none"
          >
            <ChevronLeft size={20} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={scrollRight}
            aria-label="Next selection"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-zinc-100 hover:text-black transition-colors cursor-pointer focus:outline-none"
          >
            <ChevronRight size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory gap-4 sm:gap-6 lg:gap-6 pb-4 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => onSelectCategory?.(card.linkCategory)}
            className="w-[76vw] max-w-[340px] min-w-[260px] sm:w-[44vw] sm:max-w-none md:w-[calc((100%-24px)/2)] md:min-w-[calc((100%-24px)/2)] md:max-w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] lg:min-w-[calc((100%-48px)/3)] lg:max-w-[calc((100%-48px)/3)] shrink-0 snap-start flex flex-col cursor-pointer"
          >
            <div className="relative w-full aspect-[481/601] bg-[#F4F4F5] overflow-hidden select-none">
              {card.image.endsWith('.mp4') ? (
                <video
                  src={card.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={card.title}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 639px) 76vw, (max-width: 767px) 44vw, (max-width: 1023px) 48vw, 32vw"
                  className="object-cover object-center"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              )}
            </div>

            <div className="pt-3 sm:pt-4 flex flex-col">
              <h3 className="text-sm font-bold text-[#111111] uppercase tracking-[0.02em] leading-[1.4]">
                {card.title}
              </h3>
              <p className="text-sm text-[#52504a] font-normal mt-1.5 leading-[1.45] line-clamp-2">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
