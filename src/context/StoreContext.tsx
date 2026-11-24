'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Product } from '@/types';
import { getStickyHeaderOffset } from '@/lib/scrollMemory';
import {
  DEFAULT_LOCALE,
  Dictionary,
  LOCALE_CONFIGS,
  LOCALE_COOKIE,
  LocaleCode,
  LocaleConfig,
  UI_LANG_COOKIE,
  extractLocaleFromPathname,
  formatMoney,
  getDictionary,
  localizePath,
} from '@/lib/i18n';

interface ToastState {
  isVisible: boolean;
  message: string;
  subMessage?: string;
  variant?: 'success' | 'error';
}

interface StoreContextType {
  cartCount: number;
  wishlistCount: number;
  wishlistIds: string[];
  currentUser: null;
  hasHydrated: boolean;

  isMenuOpen: boolean;
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsSearchOpen: (open: boolean) => void;
  setIsCartOpen: (open: boolean) => void;
  setCartDrawerTab: (tab: 'cart' | 'wishlist') => void;
  setIsCouponsOpen: (open: boolean) => void;
  setAuthInitialMode: (mode: 'login' | 'register') => void;
  setCurrentUser: (user: null) => void;

  isProBannerOpen: boolean;
  openProBanner: () => void;
  closeProBanner: () => void;

  addToCart: (product: Product, selectedColor: string, selectedSize?: string, quantity?: number) => void;
  toggleWishlist: (product: Product) => void;
  setQuickAddProduct: (selection: { product: Product; color: string } | null) => void;
  notifyProFeature: () => void;

  locale: LocaleCode;
  setLocale: (loc: LocaleCode) => void;
  localeConfig: LocaleConfig;
  region: LocaleCode;
  setRegion: (reg: LocaleCode) => void;
  regionConfig: LocaleConfig;
  localeHref: (path: string) => string;
  formatPrice: (amountEur: number) => string;
  t: Dictionary;

  scrollTo: (id: string) => void;
  toast: ToastState;
  showToast: (message: string, subMessage?: string, variant?: 'success' | 'error') => void;
  hideToast: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

function readCookieClient(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function writeCookieClient(name: string, value: string, days = 365): void {
  if (typeof document === 'undefined') return;
  const maxAge = days * 86400;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; samesite=lax`;
}

export const StoreProvider: React.FC<{
  children: ReactNode;
  initialLocale?: LocaleCode;
  initialUiLocale?: LocaleCode;
}> = ({
  children,
  initialLocale = DEFAULT_LOCALE,
  initialUiLocale,
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const locale: LocaleCode = extractLocaleFromPathname(pathname) ?? initialLocale;
  const localeConfig = LOCALE_CONFIGS[locale];

  const [region, setRegionState] = useState<LocaleCode>(initialUiLocale ?? locale);
  const regionConfig = LOCALE_CONFIGS[region];

  useEffect(() => {
    const savedUiLang = readCookieClient(UI_LANG_COOKIE);
    if (savedUiLang === 'en' || savedUiLang === 'bg' || savedUiLang === 'pl') {
      setRegionState(savedUiLang);
    } else {
      setRegionState(locale);
    }
  }, [locale]);

  const setRegion = useCallback((nextRegion: LocaleCode) => {
    setRegionState(nextRegion);
    writeCookieClient(UI_LANG_COOKIE, nextRegion);
  }, []);

  const t = getDictionary(region);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProBannerOpen, setIsProBannerOpen] = useState(true);
  const [toast, setToast] = useState<ToastState>({
    isVisible: false,
    message: '',
    variant: 'success',
  });

  const showToast = useCallback(
    (message: string, subMessage?: string, variant: 'success' | 'error' = 'success') => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      setToast({ isVisible: true, message, subMessage, variant });
      toastTimerRef.current = setTimeout(() => {
        setToast((prev) => ({ ...prev, isVisible: false }));
      }, 3600);
    },
    []
  );

  const hideToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast((prev) => ({ ...prev, isVisible: false }));
  }, []);

  const openProBanner = useCallback(() => {
    setIsProBannerOpen(true);
  }, []);

  const closeProBanner = useCallback(() => {
    setIsProBannerOpen(false);
  }, []);

  const scrollTo = useCallback((id: string) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (el) {
      const offset = getStickyHeaderOffset();
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const notifyProFeature = useCallback(() => {
    setIsProBannerOpen(true);
    showToast(t.liteBanner.proOnlyTitle, t.liteBanner.proOnlyBody);
  }, [showToast, t]);

  const setLocale = useCallback(
    (nextLocale: LocaleCode) => {
      writeCookieClient(LOCALE_COOKIE, nextLocale);
      writeCookieClient(UI_LANG_COOKIE, nextLocale);
      setRegionState(nextLocale);
      if (nextLocale === locale) return;
      const targetPath = localizePath(pathname || '/', nextLocale);
      const search = typeof window !== 'undefined' ? window.location.search : '';
      const hash = typeof window !== 'undefined' ? window.location.hash : '';
      router.push(`${targetPath}${search}${hash}`);
    },
    [locale, pathname, router]
  );

  const localeHref = useCallback(
    (path: string) => {
      if (!path) return `/${locale}`;
      if (path.startsWith('#') || path.startsWith('http://') || path.startsWith('https://')) {
        return path;
      }
      return localizePath(path, locale);
    },
    [locale]
  );

  const formatPrice = useCallback((amountEur: number) => formatMoney(amountEur, locale), [locale]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <StoreContext.Provider
      value={{
        cartCount: 0,
        wishlistCount: 0,
        wishlistIds: [],
        currentUser: null,
        hasHydrated: true,
        isMenuOpen,
        setIsMenuOpen,
        setIsSearchOpen: () => notifyProFeature(),
        setIsCartOpen: () => notifyProFeature(),
        setCartDrawerTab: () => {},
        setIsCouponsOpen: () => notifyProFeature(),
        setAuthInitialMode: () => {},
        setCurrentUser: () => {},
        isProBannerOpen,
        openProBanner,
        closeProBanner,
        addToCart: () => notifyProFeature(),
        toggleWishlist: () => notifyProFeature(),
        setQuickAddProduct: () => notifyProFeature(),
        notifyProFeature,
        locale,
        setLocale,
        localeConfig,
        region,
        setRegion,
        regionConfig,
        localeHref,
        formatPrice,
        t,
        scrollTo,
        toast,
        showToast,
        hideToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
