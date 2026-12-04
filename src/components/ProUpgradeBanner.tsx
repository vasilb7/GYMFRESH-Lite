'use client';

import React from 'react';
import { ArrowUpRight, ChevronLeft, X } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { useStore } from '@/context/StoreContext';

export const ProUpgradeBanner: React.FC = () => {
  const { isProBannerOpen, openProBanner, closeProBanner, t } = useStore();

  return (
    <>
      {/* Minimized Black Horizontal Side Tab (no promo icon) */}
      {!isProBannerOpen && (
        <div className="fixed right-0 bottom-5 sm:bottom-7 z-40 flex items-center pointer-events-none font-['Nunito',sans-serif]">
          <button
            type="button"
            onClick={openProBanner}
            aria-label={t.liteBanner.openBannerAria}
            className="pointer-events-auto flex items-center gap-2 bg-[#0d0d0f] hover:bg-black text-white border border-r-0 border-zinc-700 rounded-l-[12px] px-4 py-3 cursor-pointer transition-colors shadow-lg"
          >
            <ChevronLeft className="w-4 h-4 shrink-0 text-white" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] whitespace-nowrap">
              {t.liteBanner.tabLabel}
            </span>
          </button>
        </div>
      )}

      {/* Sticky Full-Width Edge-to-Edge Pro Upgrade Banner */}
      {isProBannerOpen && (
        <aside
          id="pro-upgrade"
          aria-label={t.liteBanner.title}
          className="fixed bottom-0 inset-x-0 z-40 w-full bg-[#16181c] text-white border-t border-zinc-800 shadow-[0_-12px_36px_rgba(0,0,0,0.38)] overflow-hidden font-['Nunito',sans-serif]"
        >
          <button
            type="button"
            onClick={closeProBanner}
            aria-label={t.liteBanner.closeBannerAria}
            className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-4 z-20 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Column: Full-bleed Pro Banner Photo Filling the Left Half */}
            <div className="lg:col-span-6 order-2 lg:order-1 relative overflow-hidden h-[170px] sm:h-[220px] lg:h-auto lg:min-h-[256px] bg-zinc-900">
              <img
                src="/assets/banner-pro/pro.jpg"
                alt={t.liteBanner.archesAlt[0] || t.liteBanner.title}
                className="w-full h-full lg:absolute lg:inset-0 object-cover object-[42%_20%] block select-none"
                loading="eager"
              />
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#16181c] to-transparent pointer-events-none"
              />
            </div>

            {/* Right Column: Clear Typographic Hierarchy & CTA */}
            <div className="lg:col-span-6 order-1 lg:order-2 px-4 sm:px-6 lg:px-10 xl:px-14 pt-4 sm:pt-5 lg:py-7 pr-11 sm:pr-14 flex flex-col justify-center items-start text-left max-w-2xl">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.26em] text-zinc-400">
                {t.liteBanner.eyebrow}
              </span>

              <h2 className="mt-1 text-xl sm:text-3xl lg:text-[36px] font-black uppercase tracking-tight leading-[1.03] text-[#38bdf8]">
                {t.liteBanner.title}
              </h2>

              <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-none">
                {t.liteBanner.description}
              </p>

              <div className="mt-3.5 sm:mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.proUpgradeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-6 py-2.5 bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <span>{t.liteBanner.cta}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );
};
