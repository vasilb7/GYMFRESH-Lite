'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductSectionProps {
  id?: string;
  title: string;
  actionText: string;
  onActionClick: () => void;
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, color: string, size?: string) => void;
  onOpenQuickAdd?: (product: Product, color: string) => void;
  className?: string;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  id,
  title,
  actionText,
  onActionClick,
  products,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onOpenQuickAdd,
  className,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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
    <section
      id={id}
      className={`w-full max-w-[1640px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 font-['Nunito',sans-serif] ${
        className || 'py-10 sm:py-16'
      }`}
    >
      {/* Section Header: Title & Action Link on left, Navigation Arrows on right */}
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <div className="flex items-baseline gap-3 sm:gap-4">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-black">
            {title}
          </h2>
          <button
            type="button"
            onClick={onActionClick}
            className="text-xs sm:text-[13px] font-medium text-zinc-500 hover:text-black transition-colors underline underline-offset-4 cursor-pointer focus:outline-none"
          >
            {actionText}
          </button>
        </div>

        {/* Carousel Navigation Arrows: Interactive on both mobile and desktop */}
        <div className="flex items-center gap-1 sm:gap-1.5 text-zinc-800">
          <button
            type="button"
            onClick={scrollLeft}
            aria-label={`Previous ${title} products`}
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-zinc-100 hover:text-black transition-colors cursor-pointer focus:outline-none"
          >
            <ChevronLeft size={20} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={scrollRight}
            aria-label={`Next ${title} products`}
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-zinc-100 hover:text-black transition-colors cursor-pointer focus:outline-none"
          >
            <ChevronRight size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Product Carousel: Exactly 3 full cards on desktop with 0 right-edge cutoff; peek/cutoff swipe on mobile only */}
      <div
        ref={scrollContainerRef}
        className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory gap-4 sm:gap-6 lg:gap-6 pb-4 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[76vw] max-w-[340px] min-w-[260px] sm:w-[44vw] sm:max-w-none md:w-[calc((100%-24px)/2)] md:min-w-[calc((100%-24px)/2)] md:max-w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] lg:min-w-[calc((100%-48px)/3)] lg:max-w-[calc((100%-48px)/3)] shrink-0 snap-start flex flex-col"
          >
            <ProductCard
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onOpenQuickAdd={onOpenQuickAdd}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
