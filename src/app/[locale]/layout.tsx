/** GYMFRESH storefront theme by VB CREATIVE / Васил Бенков (Vasil Benkov). All rights reserved. */

import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { Nunito } from 'next/font/google';
import '@/index.css';
import { siteConfig } from '@/config/site.config';
import { ACTIVE_FONT_THEME } from '@/config/font.config';
import { StoreProvider } from '@/context/StoreContext';
import { ClientOverlays } from '@/components/ClientOverlays';
import {
  getDictionary,
  isValidLocale,
  LOCALE_CONFIGS,
  SUPPORTED_LOCALES,
  UI_LANG_COOKIE,
} from '@/lib/i18n';

const nunito = Nunito({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const dict = getDictionary(locale);
  const cfg = LOCALE_CONFIGS[locale];
  const baseUrl = siteConfig.store.url.replace(/\/$/, '');

  return {
    title: {
      default: `${dict.brand.name} — ${dict.seo.homeTitle}`,
      template: `%s | ${dict.brand.name}`,
    },
    description: dict.seo.siteDescription,
    authors: [{ name: 'VB CREATIVE — Vasil Benkov (Васил Бенков)' }],
    creator: 'VB CREATIVE / Vasil Benkov (Васил Бенков)',
    publisher: 'VB CREATIVE',
    metadataBase: new URL(baseUrl),
    icons: {
      icon: siteConfig.store.logo.favicon,
      shortcut: siteConfig.store.logo.favicon,
    },
    openGraph: {
      title: `${dict.brand.name} — ${dict.seo.homeTitle}`,
      description: dict.seo.siteDescription,
      url: `${baseUrl}/${locale}`,
      siteName: dict.brand.name,
      locale: cfg.ogLocale,
      alternateLocale: SUPPORTED_LOCALES.filter((c) => c !== locale).map(
        (c) => LOCALE_CONFIGS[c].ogLocale
      ),
      type: 'website',
      images: [
        {
          url: '/assets/banners/shop_promo/banner-x.jpg',
          width: 1200,
          height: 630,
          alt: dict.brand.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${dict.brand.name} — ${dict.seo.homeTitle}`,
      description: dict.seo.siteDescription,
      images: ['/assets/banners/shop_promo/banner-x.jpg'],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const cookieStore = await cookies();
  const rawUiLocale = cookieStore.get(UI_LANG_COOKIE)?.value;
  const uiLocale = isValidLocale(rawUiLocale) ? rawUiLocale : undefined;
  const activeLocale = uiLocale ?? locale;

  const dict = getDictionary(activeLocale);
  const cfg = LOCALE_CONFIGS[activeLocale];

  return (
    <html
      lang={cfg.htmlLang}
      className={nunito.variable}
      data-font-theme={ACTIVE_FONT_THEME}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-white text-black font-sans antialiased"
        suppressHydrationWarning
      >
        <StoreProvider initialLocale={locale} initialUiLocale={uiLocale}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-black focus:text-white focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:underline"
          >
            {dict.system.skipToContent}
          </a>
          {children}
          <ClientOverlays />
        </StoreProvider>
      </body>
    </html>
  );
}
