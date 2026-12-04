import en from '@/locales/en.json';
import bg from '@/locales/bg.json';
import pl from '@/locales/pl.json';

export type LocaleCode = 'en' | 'bg' | 'pl';

export type Dictionary = typeof en;

export const SUPPORTED_LOCALES: readonly LocaleCode[] = ['en', 'bg', 'pl'] as const;
export const DEFAULT_LOCALE: LocaleCode = 'en';
export const LOCALE_COOKIE = 'gymfresh_locale';
export const STORE_REGION_COOKIE = 'gymfresh_region';

export interface LocaleConfig {
  code: LocaleCode;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  languageLabel: string;
  regionLabel: string;
  country: string;
  currencyCode: 'USD' | 'EUR' | 'PLN';
  currencySymbol: '$' | '€' | 'zł';
  /** Exchange multiplier relative to catalog base prices stored in EUR */
  exchangeRate: number;
}

export const LOCALE_CONFIGS: Record<LocaleCode, LocaleConfig> = {
  en: {
    code: 'en',
    htmlLang: 'en',
    hreflang: 'en-US',
    ogLocale: 'en_US',
    languageLabel: 'English (US)',
    regionLabel: 'United States · USD ($)',
    country: 'United States',
    currencyCode: 'USD',
    currencySymbol: '$',
    exchangeRate: 1.1,
  },
  bg: {
    code: 'bg',
    htmlLang: 'bg',
    hreflang: 'bg-BG',
    ogLocale: 'bg_BG',
    languageLabel: 'Български',
    regionLabel: 'България · EUR (€)',
    country: 'Bulgaria',
    currencyCode: 'EUR',
    currencySymbol: '€',
    exchangeRate: 1,
  },
  pl: {
    code: 'pl',
    htmlLang: 'pl',
    hreflang: 'pl-PL',
    ogLocale: 'pl_PL',
    languageLabel: 'Polski',
    regionLabel: 'Polska · PLN (zł)',
    country: 'Poland',
    currencyCode: 'PLN',
    currencySymbol: 'zł',
    exchangeRate: 4.3,
  },
};

export const LOCALE_LIST: LocaleConfig[] = [
  LOCALE_CONFIGS.en,
  LOCALE_CONFIGS.bg,
  LOCALE_CONFIGS.pl,
];

const DICTIONARIES: Record<LocaleCode, Dictionary> = {
  en,
  bg,
  pl,
};

export function isValidLocale(value: string | null | undefined): value is LocaleCode {
  return value === 'en' || value === 'bg' || value === 'pl';
}

export function getDictionary(locale: LocaleCode): Dictionary {
  return DICTIONARIES[locale] ?? en;
}

export function extractLocaleFromPathname(pathname: string | null | undefined): LocaleCode | null {
  if (!pathname) return null;
  const seg = pathname.split('/')[1]?.toLowerCase();
  return isValidLocale(seg) ? seg : null;
}

export function stripLocalePrefix(pathname: string): string {
  if (!pathname) return '/';
  const match = pathname.match(/^\/(en|bg|pl)(?=\/|$)(.*)$/i);
  if (!match) return pathname.startsWith('/') ? pathname : `/${pathname}`;
  const rest = match[2] || '';
  return rest ? (rest.startsWith('/') ? rest : `/${rest}`) : '/';
}

/**
 * Ensures any internal storefront href (`/` or `/shop?sort=newest#top`) carries
 * the requested locale segment (`/bg/shop?sort=newest#top`).
 */
export function localizePath(href: string, locale: LocaleCode): string {
  if (!href) return `/${locale}`;
  if (
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('#')
  ) {
    return href;
  }

  const hashIdx = href.indexOf('#');
  const beforeHash = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
  const hashPart = hashIdx >= 0 ? href.slice(hashIdx) : '';

  const qIdx = beforeHash.indexOf('?');
  const rawPath = qIdx >= 0 ? beforeHash.slice(0, qIdx) : beforeHash;
  const queryPart = qIdx >= 0 ? beforeHash.slice(qIdx) : '';

  const normalizedRaw = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const barePath = stripLocalePrefix(normalizedRaw);
  const localized = barePath === '/' ? `/${locale}` : `/${locale}${barePath}`;

  return `${localized}${queryPart}${hashPart}`;
}

export function buildAlternates(routePath: string, locale: LocaleCode, baseUrl: string) {
  const cleanBase = baseUrl.replace(/\/$/, '');
  const cleanRoute = stripLocalePrefix(routePath.startsWith('/') ? routePath : `/${routePath}`);
  const suffix = cleanRoute === '/' ? '' : cleanRoute;

  return {
    canonical: `${cleanBase}/${locale}${suffix}`,
    languages: {
      'en-US': `${cleanBase}/en${suffix}`,
      'bg-BG': `${cleanBase}/bg${suffix}`,
      'pl-PL': `${cleanBase}/pl${suffix}`,
      'x-default': `${cleanBase}/${DEFAULT_LOCALE}${suffix}`,
    },
  };
}

export function convertEurAmount(eurAmount: number, locale: LocaleCode): number {
  const rate = LOCALE_CONFIGS[locale]?.exchangeRate ?? 1;
  return Number((eurAmount * rate).toFixed(2));
}

export function formatMoney(eurAmount: number, locale: LocaleCode): string {
  const cfg = LOCALE_CONFIGS[locale] ?? LOCALE_CONFIGS.en;
  const converted = (eurAmount * cfg.exchangeRate).toFixed(2);
  if (cfg.code === 'en') {
    return `$${converted}`;
  }
  if (cfg.code === 'pl') {
    return `${converted} zł`;
  }
  return `${converted}€`;
}
