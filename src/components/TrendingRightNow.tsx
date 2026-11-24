'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { getTrendingNowData } from '@/services/editorialService';
import { useStore } from '@/context/StoreContext';

interface TrendingRightNowProps {
  onSelectCategory?: (category: string) => void;
}

export const TrendingRightNow: React.FC<TrendingRightNowProps> = ({ onSelectCategory }) => {
  const { locale, t } = useStore();
  const [activeGender, setActiveGender] = useState<'women' | 'men'>('women');
  const currentCards = getTrendingNowData(locale)[activeGender];

  return (
    <section className="w-full max-w-[1640px] mx-auto py-8 sm:py-14 px-4 sm:px-6 md:px-8 lg:px-12 font-['Nunito',sans-serif]">
      <div className="flex items-end justify-between mb-5 sm:mb-7 gap-4">
        <div>
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-black">
            {t.home.trendingNowHeading}
          </h2>

          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={() => setActiveGender('women')}
              className={`py-2 px-5 sm:px-6 text-xs sm:text-[13px] font-bold uppercase tracking-wider rounded-none transition-colors cursor-pointer focus:outline-none ${
                activeGender === 'women'
                  ? 'bg-black text-white border border-black'
                  : 'bg-[#f0f0f1] text-zinc-600 border border-transparent hover:text-black'
              }`}
            >
              {t.home.womenTab}
            </button>
            <button
              type="button"
              onClick={() => setActiveGender('men')}
              className={`py-2 px-5 sm:px-6 text-xs sm:text-[13px] font-bold uppercase tracking-wider rounded-none transition-colors cursor-pointer focus:outline-none ${
                activeGender === 'men'
                  ? 'bg-black text-white border border-black'
                  : 'bg-[#f0f0f1] text-zinc-600 border border-transparent hover:text-black'
              }`}
            >
              {t.home.menTab}
            </button>
          </div>
        </div>
      </div>

      <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-[5px] scroll-smooth snap-x snap-mandatory no-scrollbar pb-3 sm:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {currentCards.map((card) => (
          <div
            key={card.id}
            onClick={() => onSelectCategory?.(card.linkCategory)}
            className="w-[78vw] max-w-[340px] sm:w-auto shrink-0 snap-start flex flex-col group cursor-pointer"
          >
            <div className="relative h-[520px] sm:h-[620px] lg:h-[755px] w-full overflow-hidden bg-zinc-900">
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 639px) 78vw, (max-width: 1023px) 50vw, 25vw"
                className="object-cover object-center filter contrast-[1.05] brightness-[0.92]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              {card.isBlackFriday && (
                <div className="absolute bottom-6 left-6 z-10 text-white font-black uppercase tracking-tight leading-[0.88] text-[36px] sm:text-[42px] lg:text-[46px] drop-shadow-md">
                  {t.home.seasonEvent}
                  <br />
                  {t.home.eventLabel}
                  <br />
                  {t.home.saleLabel}
                </div>
              )}
            </div>

            <div className="pt-3 sm:pt-4 flex flex-col">
              <h3 className="text-sm font-bold text-[#111111] uppercase tracking-[0.02em] leading-[1.4]">
                {card.title}
              </h3>
              <p className="text-sm text-[#52504a] font-normal mt-1.5 leading-[1.45]">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
