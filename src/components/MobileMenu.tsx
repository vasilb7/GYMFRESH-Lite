'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Search, ChevronDown, Globe, Lock } from 'lucide-react';
import { FiUser } from 'react-icons/fi';
import { useStore } from '@/context/StoreContext';
import { LOCALE_LIST, LocaleCode } from '@/lib/i18n';
import { siteConfig } from '@/config/site.config';
import { CouponTicketIcon, PromoBellIcon } from '@/components/icons/PromoIcons';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory?: (category: string) => void;
}

type MenuTab = 'sale' | 'women' | 'men' | 'accessories';

interface MenuBanner {
  id: string;
  label: string;
  image: string;
  href: string;
}

interface MenuSubLink {
  label: string;
  href: string;
}

interface MenuCategoryDropdown {
  id: string;
  label: string;
  href: string;
  isSale?: boolean;
  subLinks: MenuSubLink[];
}

const MENU_TABS: { id: MenuTab; label: string }[] = [
  { id: 'sale', label: 'Sale' },
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'accessories', label: 'Accessories' },
];

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const {
    notifyProFeature,
    locale,
    setLocale,
    localeConfig,
    region,
    setRegion,
    regionConfig,
    t,
  } = useStore();
  const [mounted, setMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isActive, setIsActive] = useState(false);
  const [activeTab, setActiveTab] = useState<MenuTab>('sale');
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(null);
  const [isRegionOpen, setIsRegionOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const timer = setTimeout(() => setIsActive(true), 35);
      return () => clearTimeout(timer);
    } else {
      setIsActive(false);
      const timer = setTimeout(() => setShouldRender(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    setExpandedCategoryId(null);
  }, [activeTab]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!shouldRender) return null;

  const handleLockedProAction = (e?: React.SyntheticEvent) => {
    e?.preventDefault();
    setIsActive(false);
    setShouldRender(false);
    onClose();
    notifyProFeature();
  };

  const handleOpenSearch = () => {
    handleLockedProAction();
  };

  const isSignedIn = false;

  const tabBanners: Record<MenuTab, MenuBanner[]> = {
    sale: [
      {
        id: 'sale-women',
        label: t.mobileMenu.banners.saleWomen,
        image: '/assets/burger-menu/a1.mp4',
        href: '/shop?sort=price-low',
      },
      {
        id: 'sale-men',
        label: t.mobileMenu.banners.saleMen,
        image: '/assets/burger-menu/b2.mp4',
        href: '/shop?sort=price-low',
      },
    ],
    women: [
      {
        id: 'women-drops',
        label: t.mobileMenu.banners.womenDrops,
        image: '/assets/burger-menu/c1.webp',
        href: '/shop?category=Bodysuits',
      },
      {
        id: 'women-sets',
        label: t.mobileMenu.banners.womenSets,
        image: '/assets/burger-menu/c2.webp',
        href: '/shop?category=Training+Sets',
      },
    ],
    men: [
      {
        id: 'men-lifting',
        label: t.mobileMenu.banners.menLifting,
        image: '/assets/burger-menu/m1.mp4',
        href: '/shop?category=Tops+%26+Tanks',
      },
      {
        id: 'men-conditioning',
        label: t.mobileMenu.banners.menConditioning,
        image: '/assets/burger-menu/m2.mp4',
        href: '/shop?collection=Vengeance',
      },
    ],
    accessories: [
      {
        id: 'acc-bags',
        label: t.mobileMenu.banners.accBags,
        image: '/assets/burger-menu/z1.mp4',
        href: '/shop',
      },
      {
        id: 'acc-essentials',
        label: t.mobileMenu.banners.accEssentials,
        image: '/assets/burger-menu/z2.mp4',
        href: '/shop',
      },
    ],
  };

  const tabCategories: Record<MenuTab, MenuCategoryDropdown[]> = {
    sale: [
      {
        id: 'sale-w',
        label: t.mobileMenu.categories.saleWTitle,
        href: '/shop?sort=price-low',
        isSale: true,
        subLinks: [
          { label: t.mobileMenu.categories.saleWAll, href: '/shop?sort=price-low' },
          { label: t.mobileMenu.categories.saleWBodysuits, href: '/shop?category=Bodysuits&sort=price-low' },
          { label: t.mobileMenu.categories.saleWLeggings, href: '/shop?category=Leggings&sort=price-low' },
          { label: t.mobileMenu.categories.saleWBras, href: '/shop?category=Sports+Bras&sort=price-low' },
        ],
      },
      {
        id: 'sale-m',
        label: t.mobileMenu.categories.saleMTitle,
        href: '/shop?category=Tops+%26+Tanks&sort=price-low',
        isSale: true,
        subLinks: [
          { label: t.mobileMenu.categories.saleMAll, href: '/shop?category=Tops+%26+Tanks&sort=price-low' },
          { label: t.mobileMenu.categories.saleMTops, href: '/shop?category=Tops+%26+Tanks&sort=price-low' },
          { label: t.mobileMenu.categories.saleMShorts, href: '/shop?category=Shorts&sort=price-low' },
          { label: t.mobileMenu.categories.saleMHoodies, href: '/shop?category=Hoodies+%26+Jackets&sort=price-low' },
        ],
      },
      {
        id: 'sale-a',
        label: t.mobileMenu.categories.saleATitle,
        href: '/shop',
        isSale: true,
        subLinks: [
          { label: t.mobileMenu.categories.saleAAll, href: '/shop?sort=price-low' },
          { label: t.mobileMenu.categories.saleASets, href: '/shop?category=Training+Sets' },
        ],
      },
    ],
    women: [
      {
        id: 'women-all',
        label: t.mobileMenu.categories.womenAllTitle,
        href: '/shop',
        subLinks: [
          { label: t.mobileMenu.categories.womenAllShop, href: '/shop' },
          { label: t.mobileMenu.categories.womenNewArrivals, href: '/shop?sort=newest' },
        ],
      },
      {
        id: 'women-bodysuits',
        label: t.mobileMenu.categories.womenBodysuitsTitle,
        href: '/shop?category=Bodysuits',
        subLinks: [
          { label: t.mobileMenu.categories.womenBodysuitsAll, href: '/shop?category=Bodysuits' },
          { label: t.mobileMenu.categories.womenSoftsense, href: '/shop?collection=SoftSense' },
          { label: t.mobileMenu.categories.womenSculpt, href: '/shop?collection=Sculpt' },
        ],
      },
      {
        id: 'women-leggings',
        label: t.mobileMenu.categories.womenLeggingsTitle,
        href: '/shop?category=Leggings',
        subLinks: [
          { label: t.mobileMenu.categories.womenHighLeggings, href: '/shop?category=Leggings' },
          { label: t.mobileMenu.categories.womenShorts, href: '/shop?category=Shorts' },
        ],
      },
      {
        id: 'women-bras',
        label: t.mobileMenu.categories.womenBrasTitle,
        href: '/shop?category=Sports+Bras',
        subLinks: [
          { label: t.mobileMenu.categories.womenBras, href: '/shop?category=Sports+Bras' },
          { label: t.mobileMenu.categories.womenSets, href: '/shop?category=Training+Sets' },
        ],
      },
    ],
    men: [
      {
        id: 'men-all',
        label: t.mobileMenu.categories.menAllTitle,
        href: '/shop',
        subLinks: [
          { label: t.mobileMenu.categories.menAllShop, href: '/shop' },
          { label: t.mobileMenu.categories.menVengeance, href: '/shop?collection=Vengeance' },
        ],
      },
      {
        id: 'men-tops',
        label: t.mobileMenu.categories.menTopsTitle,
        href: '/shop?category=Tops+%26+Tanks',
        subLinks: [
          { label: t.mobileMenu.categories.menTopsAll, href: '/shop?category=Tops+%26+Tanks' },
          { label: t.mobileMenu.categories.menOversized, href: '/shop?fit=Oversized+Fit' },
        ],
      },
      {
        id: 'men-shorts',
        label: t.mobileMenu.categories.menShortsTitle,
        href: '/shop?category=Shorts',
        subLinks: [
          { label: t.mobileMenu.categories.menShorts, href: '/shop?category=Shorts' },
          { label: t.mobileMenu.categories.menHoodies, href: '/shop?category=Hoodies+%26+Jackets' },
        ],
      },
    ],
    accessories: [
      {
        id: 'acc-all',
        label: t.mobileMenu.categories.accAllTitle,
        href: '/shop',
        subLinks: [
          { label: t.mobileMenu.categories.accFullCatalog, href: '/shop' },
          { label: t.mobileMenu.categories.accTrainingSets, href: '/shop?category=Training+Sets' },
          { label: t.mobileMenu.categories.accNewDrops, href: '/shop?sort=newest' },
        ],
      },
    ],
  };

  const utilityLinks = [
    { label: t.mobileMenu.utility.accessibility, href: '/legal/privacy' },
    { label: t.mobileMenu.utility.help, href: '/faq' },
    { label: t.mobileMenu.utility.emailSignUp, href: '/auth/register' },
    { label: t.mobileMenu.utility.blog, href: '/about' },
  ];

  const banners = tabBanners[activeTab];
  const categoryDropdowns = tabCategories[activeTab];

  const handleSelectRegion = (nextRegion: LocaleCode) => {
    setRegion(nextRegion);
    setIsRegionOpen(false);
  };

  const handleSelectLocale = (nextLocale: LocaleCode) => {
    setLocale(nextLocale);
    setIsLanguageOpen(false);
  };

  const renderRegionFlag = (code: LocaleCode) => {
    if (code === 'bg') {
      return (
        <svg
          viewBox="0 0 20 20"
          className="w-6 h-6 rounded-full overflow-hidden shrink-0 border border-zinc-200"
          aria-hidden="true"
        >
          <rect width="20" height="6.67" y="0" fill="#FFFFFF" />
          <rect width="20" height="6.67" y="6.67" fill="#00966E" />
          <rect width="20" height="6.66" y="13.34" fill="#D62612" />
        </svg>
      );
    }
    if (code === 'pl') {
      return (
        <svg
          viewBox="0 0 20 20"
          className="w-6 h-6 rounded-full overflow-hidden shrink-0 border border-zinc-200"
          aria-hidden="true"
        >
          <rect width="20" height="10" y="0" fill="#FFFFFF" />
          <rect width="20" height="10" y="10" fill="#DC143C" />
        </svg>
      );
    }
    return (
      <img
        src="/assets/icons/svg/united-states-of-america.svg"
        alt=""
        width={24}
        height={24}
        className="w-6 h-6 rounded-full overflow-hidden shrink-0 border border-zinc-200 object-cover"
        aria-hidden="true"
      />
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 z-50 flex font-['Nunito',sans-serif]"
    >
      {/* Backdrop with blur matching CartDrawer */}
      <div
        data-dialog-backdrop={isActive ? 'true' : undefined}
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 ease-in-out ${isActive ? 'opacity-100' : 'opacity-0'
          }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Left slide-in drawer: full-screen on mobile, spacious on tablet/foldable, half-width on desktop */}
      <div
        data-dialog-panel="true"
        className={`relative w-full sm:w-[82vw] sm:max-w-[640px] lg:w-[680px] xl:w-1/2 xl:max-w-[760px] h-[100dvh] bg-white shadow-2xl flex flex-col z-10 transition-transform duration-300 ease-out transform ${isActive ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        {/* Top Row: Close X on left, Coupons & Profile icons on right */}
        <div className="shrink-0 flex items-center justify-between px-5 sm:px-9 pt-5 pb-3.5 bg-white">
          <button
            type="button"
            onClick={onClose}
            aria-label={t.mobileMenu.closeMenu}
            className="min-w-[48px] min-h-[48px] -ml-2 flex items-center justify-center text-black hover:text-zinc-600 transition-colors cursor-pointer focus:outline-none"
          >
            <X size={26} strokeWidth={1.8} />
          </button>

          <div className="flex items-center gap-1 -mr-1.5">
            {siteConfig.features.enableCouponsDrawer && (
              <>
                <button
                  type="button"
                  onClick={() => handleLockedProAction()}
                  aria-label={t.notificationsCenter.title}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-black hover:text-zinc-600 transition-colors cursor-pointer focus:outline-none"
                >
                  <PromoBellIcon className="w-[22px] h-[22px]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleLockedProAction()}
                  aria-label={t.couponsDrawer.title}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-black hover:text-zinc-600 transition-colors cursor-pointer focus:outline-none"
                >
                  <CouponTicketIcon className="w-[22px] h-[22px]" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => handleLockedProAction()}
              aria-label={`${t.nav.signIn} (Pro)`}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-black hover:text-zinc-600 transition-colors focus:outline-none cursor-pointer"
            >
              <span className="relative inline-flex items-center justify-center">
                <FiUser className="w-[22px] h-[22px] stroke-[2]" />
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
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Search Trigger Bar */}
        <div className="shrink-0 px-5 sm:px-9 pb-4 bg-white">
          <button
            type="button"
            onClick={handleOpenSearch}
            className="w-full min-h-[50px] sm:min-h-[56px] px-4 bg-[#F4F4F5] hover:bg-zinc-200/75 text-zinc-500 flex items-center gap-3 text-left transition-colors rounded-none cursor-pointer focus:outline-none"
          >
            <Search size={20} strokeWidth={1.9} className="text-black shrink-0" />
            <span className="text-sm sm:text-base text-zinc-500 font-normal flex-1">
              {t.nav.searchPlaceholder}
            </span>
            <Lock className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Category Tabs: Sale | Women | Men | Accessories */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="shrink-0 px-5 sm:px-9 border-b border-zinc-200 flex items-center gap-7 sm:gap-9 bg-white"
        >
          {MENU_TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative py-3 text-[15px] sm:text-[17px] transition-colors cursor-pointer whitespace-nowrap focus:outline-none ${selected ? 'font-bold text-black' : 'font-normal text-zinc-600 hover:text-black'
                  }`}
              >
                {t.mobileMenu.tabs[tab.id]}
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-black"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content Body */}
        <div
          data-dialog-scroll="true"
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y bg-white"
        >
          {/* Promo Banner Stack: full-width stacked vertically on mobile & tablet, 2 columns on wide desktop */}
          <div className="pt-5 px-5 sm:px-9">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5 sm:gap-4">
              {banners.map((banner) => (
                <button type="button"
                  key={banner.id} onClick={handleLockedProAction}
                  className="relative w-full aspect-[16/9] overflow-hidden bg-black block rounded-none focus:outline-none"
                >
                  {banner.image.endsWith('.mp4') ? (
                    <video
                      src={banner.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={banner.label}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <Image
                      src={banner.image}
                      alt={banner.label}
                      fill
                      sizes="(max-width: 1279px) 90vw, 420px"
                      className="object-cover object-center"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                  />
                  <span className="absolute bottom-4 left-4 sm:bottom-5 sm:left-6 xl:bottom-4 xl:left-5 text-base sm:text-xl xl:text-base font-black uppercase tracking-wide text-white leading-none">
                    {banner.label}
                  </span>
                  <Lock className="w-4 h-4 text-white/90 absolute top-3.5 right-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          {/* Expandable Dropdown Categories */}
          <nav
            aria-label={`${activeTab} categories`}
            className="mt-5 px-5 sm:px-9 divide-y divide-zinc-100"
          >
            {categoryDropdowns.map((cat) => {
              const isExpanded = expandedCategoryId === cat.id;
              return (
                <div key={cat.id}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedCategoryId((prev) => (prev === cat.id ? null : cat.id))
                    }
                    className={`w-full min-h-[54px] sm:min-h-[60px] flex items-center justify-between py-3 text-base sm:text-lg font-semibold transition-colors cursor-pointer text-left focus:outline-none ${cat.isSale ? 'text-[#B91C1C]' : 'text-[#111]'
                      }`}
                  >
                    <span>{cat.label}</span>
                    <ChevronDown
                      size={20}
                      strokeWidth={1.8}
                      className={`text-zinc-600 shrink-0 transition-transform duration-300 ease-out ${isExpanded ? 'rotate-180' : 'rotate-0'
                        }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-3.5 pl-3.5 space-y-1">
                        {cat.subLinks.map((sub) => (
                          <button type="button"
                            key={sub.label} tabIndex={isExpanded ? 0 : -1}
                            onClick={handleLockedProAction}
                            className="group min-h-[44px] flex items-center py-2 text-sm sm:text-[15px] text-zinc-600 hover:text-black transition-colors"
                          >
                            <span className="relative inline-block py-0.5">
                              <span className="inline-flex items-center gap-1.5">{sub.label}<Lock className="w-3 h-3 text-zinc-400" aria-hidden="true" /></span>
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute left-0 bottom-0 h-[1.5px] w-0 bg-black transition-[width] duration-300 ease-out group-hover:w-full"
                              />
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Secondary Utility Links */}
          <nav
            aria-label="Support and information"
            className="mt-6 px-5 sm:px-9 space-y-1.5"
          >
            {utilityLinks.map((item) => (
              <button type="button"
                key={item.label} onClick={handleLockedProAction}
                className="group min-h-[44px] flex items-center text-[15px] sm:text-base text-zinc-500 hover:text-black transition-colors"
              >
                <span className="relative inline-block py-0.5">
                  <span className="inline-flex items-center gap-1.5">{item.label}<Lock className="w-3 h-3 text-zinc-400" aria-hidden="true" /></span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 bottom-0 h-[1.5px] w-0 bg-black transition-[width] duration-300 ease-out group-hover:w-full"
                  />
                </span>
              </button>
            ))}
          </nav>

          {/* Bottom Region & Language Dropdowns + Logged-In Profile & Sign Out */}
          <div className="mt-6 px-5 sm:px-9 pb-10 space-y-2 border-t border-zinc-100 pt-5">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-400 mb-0.5">
                {t.mobileMenu.regionCaption}
              </span>
              <button
                type="button"
                aria-expanded={isRegionOpen}
                onClick={() => setIsRegionOpen((prev) => !prev)}
                className="w-full min-h-[46px] flex items-center justify-between py-2 text-sm sm:text-[15px] font-medium text-[#111] cursor-pointer focus:outline-none"
                aria-label={t.mobileMenu.selectRegion}
              >
                <span className="inline-flex items-center gap-3">
                  {renderRegionFlag(region)}
                  <span>{regionConfig.regionLabel}</span>
                </span>
                <ChevronDown
                  size={18}
                  strokeWidth={1.8}
                  className={`text-zinc-500 shrink-0 transition-transform duration-300 ease-out ${isRegionOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isRegionOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
              >
                <div className="overflow-hidden">
                  <div className="pl-9 pb-2 space-y-1">
                    {LOCALE_LIST.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        tabIndex={isRegionOpen ? 0 : -1}
                        onClick={() => handleSelectRegion(opt.code)}
                        className={`w-full text-left py-2 text-sm inline-flex items-center gap-2.5 transition-colors cursor-pointer ${opt.code === region ? 'font-bold text-black' : 'text-zinc-500 hover:text-black'
                          }`}
                      >
                        {renderRegionFlag(opt.code)}
                        <span>{opt.regionLabel}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-400 mb-0.5">
                {t.mobileMenu.languageCaption}
              </span>
              <button
                type="button"
                aria-expanded={isLanguageOpen}
                onClick={() => setIsLanguageOpen((prev) => !prev)}
                className="w-full min-h-[46px] flex items-center justify-between py-2 text-sm sm:text-[15px] font-medium text-[#111] transition-colors cursor-pointer focus:outline-none"
                aria-label={t.mobileMenu.selectLanguage}
              >
                <span className="inline-flex items-center gap-3">
                  <Globe size={20} strokeWidth={1.7} className="w-6 text-zinc-700 shrink-0" aria-hidden="true" />
                  <span>{localeConfig.languageLabel}</span>
                </span>
                <ChevronDown
                  size={18}
                  strokeWidth={1.8}
                  className={`text-zinc-500 shrink-0 transition-transform duration-300 ease-out ${isLanguageOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isLanguageOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
              >
                <div className="overflow-hidden">
                  <div className="pl-9 pb-2 space-y-1">
                    {LOCALE_LIST.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        tabIndex={isLanguageOpen ? 0 : -1}
                        onClick={() => handleSelectLocale(opt.code)}
                        className={`w-full text-left py-2 text-sm transition-colors cursor-pointer ${opt.code === locale ? 'font-bold text-black' : 'text-zinc-500 hover:text-black'
                          }`}
                      >
                        {opt.languageLabel}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Profile & Sign Out section directly under Language (Desktop & Mobile) */}
            <div className="pt-4 mt-2 border-t border-zinc-200 space-y-3">
              <button
                type="button"
                onClick={() => handleLockedProAction()}
                className="w-full min-h-[48px] px-4 border border-zinc-200 hover:border-black bg-white text-[#111] text-[15px] font-medium rounded-[4px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>{t.nav.signIn}</span>
                <Lock className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
              </button>

              {siteConfig.features.enableCouponsDrawer && (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleLockedProAction()}
                    className="w-full min-h-[48px] px-4 border border-zinc-200 hover:border-black bg-white text-[#111] text-[15px] font-bold rounded-[4px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <PromoBellIcon className="w-5 h-5 shrink-0" />
                    <span>{t.notificationsCenter.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLockedProAction()}
                    className="w-full min-h-[48px] px-4 border border-[#D2DCFA] hover:border-[#1539CF] bg-[#F5F7FF] text-[#1539CF] text-[15px] font-bold rounded-[4px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <CouponTicketIcon className="w-5 h-5 shrink-0" />
                    <span>{t.couponsDrawer.title}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
