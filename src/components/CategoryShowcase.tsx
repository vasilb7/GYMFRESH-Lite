'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getDiscoverCategoriesSync } from '@/services/productService';
import { DiscoverCategory } from '@/types/product';
import { LocaleCode } from '@/lib/i18n';
import { useStore } from '@/context/StoreContext';

interface CategoryShowcaseProps {
  onSelectCategory?: (categoryId: string) => void;
  initialCategories?: DiscoverCategory[];
  initialLocale?: LocaleCode;
}

export const CategoryShowcase: React.FC<CategoryShowcaseProps> = ({
  initialCategories,
  initialLocale,
}) => {
  const { locale, t } = useStore();
  const categories =
    initialCategories && (!initialLocale || initialLocale === locale)
      ? initialCategories
      : getDiscoverCategoriesSync(locale);
  return (
    <section className="w-full max-w-[1640px] mx-auto py-8 sm:py-12 px-4 sm:px-6 md:px-8 lg:px-12 font-sans">
      <div className="flex items-baseline justify-between mb-6 sm:mb-8">
        <div>
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-zinc-600">
            {t.home.discoverMoreEyebrow}
          </span>
          <h2 className="text-base sm:text-lg md:text-xl font-bold uppercase tracking-[0.16em] text-black mt-0.5">
            {t.home.shopByCategoryHeading}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={'#softsense-collection'}
            className="group relative h-[360px] sm:h-[420px] md:h-[460px] w-full overflow-hidden bg-zinc-100 block"
          >
            <Image
              src={cat.image}
              alt={cat.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-center filter contrast-[1.05] brightness-[0.92] transition-opacity duration-300"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

            <div className="absolute top-4 left-4 z-10 bg-white/95 text-black text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3 py-1 shadow-xs">
              {cat.tag}
            </div>

            <div className="absolute bottom-6 sm:bottom-8 inset-x-5 sm:inset-x-6 z-10 text-white">
              <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide leading-tight">
                {cat.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-zinc-200 font-normal mt-1 leading-snug">
                {cat.subtitle}
              </p>

              <div className="mt-4">
                <span className="inline-block bg-white text-black hover:bg-zinc-100 uppercase text-[11px] font-bold tracking-[0.18em] px-5 py-2.5 transition-colors shadow-sm">
                  {cat.actionText}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
