'use client';

import React from 'react';
import { ArrowUpRight, ChevronLeft, X } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { useStore } from '@/context/StoreContext';
import { CouponTicketIcon } from '@/components/icons/PromoIcons';

const ARCH_IMAGES = [
  {
    src: 'https://cdn.cardecal.eu/vb-creative/img1.png',
    heightClass: 'h-[82px] sm:h-[125px] lg:h-[185px]',
  },
  {
    src: 'https://cdn.cardecal.eu/vb-creative/img3542346%20436%206345.png',
    heightClass: 'h-[110px] sm:h-[165px] lg:h-[235px]',
  },
  {
    src: 'https://cdn.cardecal.eu/vb-creative/img2.png',
    heightClass: 'h-[68px] sm:h-[100px] lg:h-[145px]',
  },
] as const;

export const ProUpgradeBanner: React.FC = () => {
  const { isProBannerOpen, openProBanner, closeProBanner, t } = useStore();

  return (
    <>
      {/* Minimized Horizontal Side Tab (Coupons Drawer Style, Horizontal Alignment) */}
      {!isProBannerOpen && (
        <div className="fixed right-0 bottom-5 sm:bottom-7 z-40 flex items-center pointer-events-none font-['Nunito',sans-serif]">
          <button
            type="button"
            onClick={openProBanner}
            aria-label={t.liteBanner.openBannerAria}
            className="pointer-events-auto flex items-center gap-2.5 bg-[#EAEFFD] hover:bg-[#DAE5F7] text-[#1539CF] border border-r-0 border-[#D0DDF5] rounded-l-[14px] px-4 py-3 cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] whitespace-nowrap">
              {t.liteBanner.tabLabel}
            </span>
            <CouponTicketIcon className="w-[18px] h-[18px] shrink-0" />
          </button>
        </div>
      )}

      {/* Sticky Full-Width Edge-to-Edge Pro Upgrade Banner */}
      {isProBannerOpen && (
        <aside
          id="pro-upgrade"
          aria-label={t.liteBanner.title}
          className="fixed bottom-0 inset-x-0 z-40 w-full bg-[#16181c] text-white border-t border-zinc-800 shadow-[0_-12px_36px_rgba(0,0,0,0.35)] overflow-hidden font-['Nunito',sans-serif]"
        >
          <button
            type="button"
            onClick={closeProBanner}
            aria-label={t.liteBanner.closeBannerAria}
            className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-4 z-20 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 pt-4 sm:pt-5 lg:pt-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 sm:gap-6 lg:gap-10">
              {/* Left Column: 3 Staggered Flush-Bottom Arch Photo Windows */}
              <div className="lg:col-span-5 order-2 lg:order-1 flex items-end justify-center lg:justify-start gap-2 sm:gap-3 w-full">
                {ARCH_IMAGES.map((arch, idx) => (
                  <div
                    key={arch.src}
                    className={`relative flex-1 max-w-[145px] ${arch.heightClass} rounded-t-full overflow-hidden bg-zinc-800 shrink-0`}
                  >
                    <img
                      src={arch.src}
                      alt={t.liteBanner.archesAlt[idx] || t.brand.name}
                      className="w-full h-full object-cover object-top block select-none"
                      loading="eager"
                    />
                  </div>
                ))}
              </div>

              {/* Right Column: Clear Typographic Hierarchy & CTA */}
              <div className="lg:col-span-7 order-1 lg:order-2 pb-2 sm:pb-3 lg:py-5 pr-8 sm:pr-10 flex flex-col items-start text-left">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.26em] text-zinc-400">
                  {t.liteBanner.eyebrow}
                </span>

                <h2 className="mt-1 text-xl sm:text-3xl lg:text-[34px] font-black uppercase tracking-tight leading-[1.04] text-[#38bdf8]">
                  {t.liteBanner.title}
                </h2>

                <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-2xl line-clamp-2 sm:line-clamp-none">
                  {t.liteBanner.description}
                </p>

                <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={siteConfig.proUpgradeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 sm:px-6 py-2.5 bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                  >
                    <span>{t.liteBanner.cta}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );
};
