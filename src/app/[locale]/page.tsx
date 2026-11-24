import type { Metadata } from 'next';
import { Storefront } from '@/components/Storefront';
import { siteConfig } from '@/config/site.config';
import {
  getDictionary,
  isValidLocale,
  LOCALE_CONFIGS,
} from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import {
  getDiscoverCategories,
  getFeaturedProducts,
  getNewArrivals,
  getSoftsenseProducts,
} from '@/services/productService';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const dict = getDictionary(locale);
  const fullTitle = `${dict.brand.name} — ${dict.seo.homeTitle}`;

  return buildPageMetadata({
    locale,
    routePath: '/',
    title: dict.seo.homeTitle,
    absoluteTitle: fullTitle,
    description: dict.seo.homeDescription,
  });
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : 'en';
  const dict = getDictionary(locale);
  const cfg = LOCALE_CONFIGS[locale];
  const baseUrl = siteConfig.store.url.replace(/\/$/, '');
  const [featuredProducts, softsenseProducts, newArrivals, discoverCategories] = await Promise.all([
    getFeaturedProducts(),
    getSoftsenseProducts(),
    getNewArrivals(),
    getDiscoverCategories(locale),
  ]);

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.store.name,
    url: `${baseUrl}/${locale}`,
    logo: `${baseUrl}/assets/icons/svg/logo.svg`,
    contactPoint: {
      '@type': 'ContactPoint',
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      contactType: 'customer service',
      availableLanguage: ['English', 'Bulgarian', 'Polish'],
    },
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.store.name,
    url: `${baseUrl}/${locale}`,
    inLanguage: cfg.hreflang,
    description: dict.seo.homeDescription,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/${locale}/shop?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
        }}
      />
      <Storefront
        initialLocale={locale}
        initialFeaturedProducts={featuredProducts}
        initialSoftsenseProducts={softsenseProducts}
        initialNewArrivals={newArrivals}
        initialDiscoverCategories={discoverCategories}
      />
    </>
  );
}
