'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/context/StoreContext';

interface SplitBannersProps {
  onShopWomen?: () => void;
  onShopMen?: () => void;
}

export const SplitBanners: React.FC<SplitBannersProps> = () => {
  const { localeHref, t } = useStore();

  return (
    <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden">
      {/* Left Banner: WOMEN */}
      <div className="relative h-[380px] sm:h-[480px] md:h-[600px] w-full overflow-hidden group">
        <Image
          src="/assets/categories/women.jpg"
          alt={t.home.splitWomenAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center filter contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

        <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-10 w-auto">
          <Link
            href={'#featured-drops'}
            className="inline-block uppercase text-[11px] sm:text-xs tracking-[0.2em] font-semibold bg-black text-white px-6 sm:px-8 py-3 sm:py-3.5 hover:bg-zinc-800 transition-colors duration-200 cursor-pointer rounded-none whitespace-nowrap shadow-md focus:outline-none border-0"
          >
            {t.home.splitWomenCta}
          </Link>
        </div>
      </div>

      {/* Right Banner: MEN */}
      <div className="relative h-[380px] sm:h-[480px] md:h-[600px] w-full overflow-hidden group">
        <Image
          src="/assets/categories/men.jpg"
          alt={t.home.splitMenAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center filter contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

        <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-10 w-auto">
          <Link
            href={'#new-arrivals'}
            className="inline-block uppercase text-[11px] sm:text-xs tracking-[0.2em] font-semibold bg-black text-white px-6 sm:px-8 py-3 sm:py-3.5 hover:bg-zinc-800 transition-colors duration-200 cursor-pointer rounded-none whitespace-nowrap shadow-md focus:outline-none border-0"
          >
            {t.home.splitMenCta}
          </Link>
        </div>
      </div>
    </section>
  );
};
