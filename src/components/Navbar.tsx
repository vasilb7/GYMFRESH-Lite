'use client';

import React from 'react';
import Link from 'next/link';
import { HiOutlineBars2 } from 'react-icons/hi2';
import { IoSearchOutline, IoBagOutline } from 'react-icons/io5';
import { FiUser, FiHeart } from 'react-icons/fi';
import { Lock } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { siteConfig } from '@/config/site.config';
import { CouponTicketIcon } from '@/components/icons/PromoIcons';

export interface NavbarProps {
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenWishlist?: () => void;
  onOpenUser?: () => void;
  onSignOut?: () => void;
  cartCount: number;
  wishlistCount?: number;
  isSticky?: boolean;
  isAuthenticated?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMenu,
  onOpenSearch,
  onOpenCart,
  onOpenWishlist,
  onOpenUser,
  cartCount,
  wishlistCount = 0,
  isSticky = true,
}) => {
  const { t, localeHref, notifyProFeature } = useStore();

  const navLinks = [
    { label: t.nav.shop, rawHref: '/shop' },
    { label: t.nav.about, rawHref: '/about' },
    { label: t.nav.faq, rawHref: '/faq' },
    { label: t.nav.contact, rawHref: '/contact' },
  ];

  return (
    <header
      className={`${
        isSticky ? 'sticky top-0 z-40 ' : ''
      }w-full bg-white h-[90px] md:h-[95px] px-4 sm:px-6 md:px-10 lg:px-12 flex items-center justify-between border-b border-zinc-100 transition-colors`}
    >
      {/* Left: 2-line Menu, Locked Search & Locked Desktop Nav Links (1:1 with Pro) */}
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open Navigation Menu"
          className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-black hover:opacity-70 transition-opacity focus:outline-none focus-visible:underline cursor-pointer"
        >
          <HiOutlineBars2 className="w-6 h-6 sm:w-[26px] sm:h-[26px] stroke-[2.2]" />
        </button>

        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Search Catalog (Pro)"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-black hover:opacity-70 transition-opacity relative focus:outline-none focus-visible:underline cursor-pointer"
        >
          <IoSearchOutline className="w-5 h-5 sm:w-[22px] sm:h-[22px] stroke-[2.5]" />
          <Lock className="w-2.5 h-2.5 text-zinc-500 absolute bottom-2 right-1.5" aria-hidden="true" />
        </button>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-5 ml-1">
          {navLinks.map((item) => (
            <button
              key={item.rawHref}
              type="button"
              onClick={notifyProFeature}
              className="min-h-[44px] flex items-center gap-1 text-[11px] xl:text-xs font-bold uppercase tracking-[0.14em] text-zinc-600 hover:text-[#111] transition-colors focus:outline-none focus-visible:underline cursor-pointer"
            >
              <span>{item.label}</span>
              <Lock className="w-3 h-3 text-zinc-400 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </nav>
      </div>

      {/* Center: Brand Wordmark GYMFRESH */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center">
        <Link
          href={localeHref('/')}
          className="text-lg sm:text-[22px] font-black tracking-tight uppercase text-black hover:opacity-90 inline-block font-['Nunito',sans-serif] focus:outline-none focus-visible:underline"
        >
          GYMFRESH
        </Link>
      </div>

      {/* Right: Coupons, Wishlist, User Profile & Shopping Bag (1:1 Locked Pro Icons) */}
      <div className="flex items-center gap-1 sm:gap-2">
        {siteConfig.features.enableCouponsDrawer && (
          <button
            type="button"
            onClick={notifyProFeature}
            aria-label={`${t.couponsDrawer.headerAria} (Pro)`}
            className="hidden sm:flex min-w-[44px] min-h-[44px] items-center justify-center text-black hover:opacity-70 transition-opacity relative focus:outline-none focus-visible:underline cursor-pointer"
          >
            <CouponTicketIcon className="w-[22px] h-[22px]" />
            <Lock className="w-2.5 h-2.5 text-zinc-500 absolute bottom-1.5 right-1.5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={onOpenWishlist}
          aria-label={`View Wishlist (${wishlistCount} items) (Pro)`}
          className="hidden sm:flex min-w-[44px] min-h-[44px] items-center justify-center text-black hover:opacity-70 transition-opacity relative focus:outline-none focus-visible:underline cursor-pointer"
        >
          <FiHeart className="w-5 h-5 stroke-[2]" />
          <Lock className="w-2.5 h-2.5 text-zinc-500 absolute bottom-1.5 right-1.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenUser}
          aria-label="User Account (Pro)"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-black hover:opacity-70 transition-opacity focus:outline-none focus-visible:underline cursor-pointer"
        >
          <span className="relative inline-flex items-center justify-center">
            <FiUser className="w-5 h-5 sm:w-[22px] sm:h-[22px] stroke-[2]" />
            <span
              aria-hidden="true"
              className="absolute -bottom-1 -right-1.5 w-3.5 h-3.5 rounded-full ring-[1.5px] ring-white flex items-center justify-center bg-[#DC2626]"
            >
              <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5">
                <path
                  d="M3.2 3.2 8.8 8.8M8.8 3.2 3.2 8.8"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`View Cart (${cartCount} items) (Pro)`}
          className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-black hover:opacity-70 transition-opacity relative focus:outline-none focus-visible:underline cursor-pointer"
        >
          <IoBagOutline className="w-5 h-5 sm:w-[22px] sm:h-[22px] stroke-[2.5]" />
          <Lock className="w-2.5 h-2.5 text-zinc-500 absolute bottom-1.5 right-1.5" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
};
