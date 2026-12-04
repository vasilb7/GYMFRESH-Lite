'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { IoBagAddOutline } from 'react-icons/io5';
import { Product } from '../types';
import { isPaleSwatchHex, resolveSwatchHex } from '@/lib/colorSwatch';
import { getPdlBadges } from '@/lib/productBadges';
import { ProductBadgeStack } from '@/components/ProductBadgeStack';
import { useStore } from '@/context/StoreContext';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, selectedColor: string, selectedSize?: string) => void;
  onOpenQuickAdd?: (product: Product, selectedColor: string) => void;
  onClick?: () => void;
  showSwatches?: boolean;
  priority?: boolean;
}

const AVAILABLE_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];
const FALLBACK_PRODUCT_IMAGE = '/assets/shop/women-bodysuit/front.jpg';

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onOpenQuickAdd,
  onClick,
  showSwatches = true,
  priority = false,
}) => {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { t, formatPrice, notifyProFeature } = useStore();

  const currentColor =
    product.colors?.[selectedColorIndex] ||
    product.colors?.[0] || { name: 'Default', hex: '#000000' };
  const matchedVariant =
    product.variants?.[selectedColorIndex] ??
    product.variants?.find(
      (v) => v.colorName.toLowerCase() === currentColor.name.toLowerCase()
    );
  const variantImages =
    matchedVariant?.images && matchedVariant.images.length > 0
      ? matchedVariant.images
      : product.images;
  const activeImage =
    isHovered && variantImages.length > 1
      ? variantImages[1]
      : variantImages[0];

  const [imgSrc, setImgSrc] = useState<string>(activeImage || FALLBACK_PRODUCT_IMAGE);

  useEffect(() => {
    setImgSrc(activeImage || FALLBACK_PRODUCT_IMAGE);
  }, [activeImage]);

  const hasColor = currentColor.name && currentColor.name !== 'Default';
  const productHref = '#pro-upgrade';

  const pdlBadges = getPdlBadges(product, t.plp.badges);

  const formattedPrice = formatPrice(product.price);
  const formattedOriginalPrice = product.originalPrice
    ? formatPrice(product.originalPrice)
    : null;

  const formattedRating = Number.isInteger(product.rating)
    ? product.rating.toString()
    : product.rating.toFixed(1);

  return (
    <article
      className="group flex flex-col w-full text-left font-sans"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Frame: 481px by 601px aspect ratio */}
      <div className="relative w-full aspect-[481/601] bg-[#F4F4F5] overflow-hidden select-none">
        <Link
          href={productHref}
          onClick={(e) => { e.preventDefault(); if (onClick) onClick(); else notifyProFeature(); }}
          aria-label={product.title}
          className="block relative w-full h-full focus:outline-none"
        >
          <Image
            src={imgSrc}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
            fetchPriority={priority ? 'high' : undefined}
            onError={() => {
              if (imgSrc !== FALLBACK_PRODUCT_IMAGE) {
                setImgSrc(FALLBACK_PRODUCT_IMAGE);
              }
            }}
            className="object-cover object-center"
          />
        </Link>

        {/* Mobile Top-Left Quick Add Button */}
        <button
          type="button"
          aria-label={`Quick add ${product.title}`}
          onClick={(e) => {
            e.stopPropagation();
            const productWithColorImages =
              variantImages.length > 0 ? { ...product, images: variantImages } : product;
            if (onOpenQuickAdd) {
              onOpenQuickAdd(productWithColorImages, currentColor.name);
            } else {
              onAddToCart(productWithColorImages, currentColor.name, 'M');
            }
          }}
          className="sm:hidden absolute top-3 left-3 z-10 w-9 h-9 rounded-full bg-white shadow-xs flex items-center justify-center text-black hover:bg-zinc-50 transition-colors focus:outline-none cursor-pointer"
        >
          <IoBagAddOutline className="w-5 h-5 text-black stroke-[2]" />
        </button>

        {/* Top-Right Heart Wishlist Button */}
        <button
          type="button"
          aria-pressed={isWishlisted}
          aria-label={
            isWishlisted
              ? `${t.common.removeFromWishlist}: ${product.title}`
              : `${t.common.addToWishlist}: ${product.title}`
          }
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className="absolute top-3 right-3 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-xs flex items-center justify-center text-black hover:bg-zinc-50 transition-colors focus:outline-none cursor-pointer"
        >
          <Heart
            size={18}
            strokeWidth={1.8}
            className={isWishlisted ? 'fill-[#E11D48] text-[#E11D48]' : 'text-black fill-none'}
          />
        </button>

        {/* Bottom-Left Promo & Marketing Badges flush to left border - Hidden during desktop hover when size grid shows */}
        {pdlBadges.length > 0 && (
          <div
            className={`absolute bottom-3 left-0 z-10 transition-opacity duration-150 sm:group-hover:opacity-0 sm:group-hover:pointer-events-none ${
              isHovered ? 'sm:opacity-0 sm:pointer-events-none' : 'opacity-100'
            }`}
          >
            <ProductBadgeStack badges={pdlBadges} />
          </div>
        )}

        {/* Desktop Quick Add on Hover (4x2 Size Grid Table matching Image 2) */}
        <div
          className={`hidden sm:grid grid-cols-4 bg-zinc-200 gap-px border border-zinc-200 absolute bottom-0 inset-x-0 z-20 transition-opacity duration-150 sm:group-hover:opacity-100 sm:group-hover:pointer-events-auto ${
            isHovered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {AVAILABLE_SIZES.map((size) => {
            const isOutOfStock = Boolean(product.outOfStockSizes?.includes(size));

            if (isOutOfStock) {
              return (
                <div
                  key={size}
                  title={t.common.outOfStock}
                  className="relative h-11 sm:h-12 bg-white text-zinc-300 text-xs sm:text-[13px] font-semibold tracking-wider flex items-center justify-center select-none cursor-not-allowed overflow-hidden"
                >
                  {/* Diagonal slash line matching Image 2 from bottom-left to top-right */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1="0"
                      y1="100"
                      x2="100"
                      y2="0"
                      stroke="#d4d4d8"
                      strokeWidth="1.2"
                    />
                  </svg>
                  <span className="relative z-10">{size}</span>
                </div>
              );
            }

            return (
              <button
                key={size}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const productWithColorImages =
                    variantImages.length > 0 ? { ...product, images: variantImages } : product;
                  onAddToCart(productWithColorImages, currentColor.name, size);
                }}
                className="h-11 sm:h-12 bg-white hover:!bg-black hover:text-white text-black text-xs sm:text-[13px] font-semibold tracking-wider flex items-center justify-center transition-colors cursor-pointer select-none focus:outline-none"
              >
                {size}
              </button>
            );
          })}
          {/* 8th cell: empty box with matching border (Image 2) */}
          <div className="h-11 sm:h-12 bg-white select-none" aria-hidden="true" />
        </div>
      </div>

      {showSwatches && product.colors && product.colors.length > 0 && (
        <div
          className="pt-2.5 pb-0.5 flex flex-wrap items-center gap-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          {product.colors.map((color, idx) => {
            const isSelected = selectedColorIndex === idx;
            const displayHex = resolveSwatchHex(color.hex);
            const isPale = isPaleSwatchHex(displayHex);

            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={color.name}
                aria-pressed={isSelected}
                onClick={() => setSelectedColorIndex(idx)}
                className={`w-5 h-5 sm:w-[22px] sm:h-[22px] rounded-none transition-colors cursor-pointer flex items-center justify-center shrink-0 box-border ${
                  isSelected
                    ? 'p-[2px] border-[1.5px] sm:border-2 border-black bg-white'
                    : isPale
                      ? 'border-[1.5px] border-[#d4d5da] hover:border-zinc-500'
                      : 'border border-transparent hover:border-zinc-400'
                }`}
              >
                <span
                  className={`w-full h-full block rounded-none ${
                    isSelected && isPale ? 'border border-zinc-200/80' : ''
                  }`}
                  style={{ backgroundColor: displayHex }}
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Product Details Section */}
      <div className="pt-2 sm:pt-2.5 flex flex-col flex-grow">
        {/* Mobile-only Rating on its own line above title */}
        <div className="sm:hidden text-xs font-bold text-zinc-900 mb-0.5">
          ★ {formattedRating}
        </div>

        {/* Desktop: Title (left) & Rating (right) on the same line */}
        <div className="flex items-start justify-between gap-2">
          <h3
            className="text-sm sm:text-[15px] font-medium text-zinc-900 tracking-tight leading-snug truncate"
            title={product.title}
          >
            <Link
              href={productHref}
              onClick={(e) => { e.preventDefault(); if (onClick) onClick(); else notifyProFeature(); }}
              className="hover:underline focus:outline-none"
            >
              {product.title}
            </Link>
          </h3>

          {/* Desktop Star Rating */}
          <span className="hidden sm:inline-block text-xs sm:text-[13px] font-semibold text-zinc-900 shrink-0">
            ★ {formattedRating}
          </span>
        </div>

        {/* Fit / Color Description */}
        <div className="text-xs sm:text-[13px] text-zinc-600 font-normal mt-0.5 truncate">
          {product.fit ? `${product.fit} · ` : t.plp.defaultFitPrefix}
          {currentColor.name}
        </div>

        {/* Pricing Line (Image 2 discount design: black current price + red strikethrough original) */}
        <div className="flex items-center gap-2 mt-1 sm:mt-1.5 text-sm sm:text-base">
          <span className="font-semibold text-zinc-900">
            {formattedPrice}
          </span>
          {formattedOriginalPrice && (
            <span className="text-[#DC2626] line-through text-sm sm:text-[15px] font-normal">
              {formattedOriginalPrice}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};