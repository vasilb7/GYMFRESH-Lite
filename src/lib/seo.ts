import type { Metadata } from 'next';
import { siteConfig } from '@/config/site.config';
import {
  buildAlternates,
  getDictionary,
  LOCALE_CONFIGS,
  LocaleCode,
  SUPPORTED_LOCALES,
} from '@/lib/i18n';

const DEFAULT_OG_IMAGE = '/assets/banners/shop_promo/banner-x.jpg';

export function truncateMetaDescription(text: string, maxLen = 158): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLen) return normalized;
  const sliced = normalized.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const clean = lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return `${clean.replace(/[.,;:–—\s]+$/, '')}…`;
}

export interface BuildPageMetadataOptions {
  locale: LocaleCode;
  routePath: string;
  title: string;
  description: string;
  absoluteTitle?: string;
  image?: string;
  imageAlt?: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
}

export function buildPageMetadata({
  locale,
  routePath,
  title,
  description,
  absoluteTitle,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  ogType = 'website',
  noindex = false,
}: BuildPageMetadataOptions): Metadata {
  const dict = getDictionary(locale);
  const cfg = LOCALE_CONFIGS[locale];
  const baseUrl = siteConfig.store.url.replace(/\/$/, '');
  const cleanDesc = truncateMetaDescription(description, 158);
  const normalizedSuffix = routePath === '/' ? '' : routePath.startsWith('/') ? routePath : `/${routePath}`;
  const canonicalUrl = `${baseUrl}/${locale}${normalizedSuffix}`;
  const fullSocialTitle = absoluteTitle ?? `${title} | ${dict.brand.name}`;
  const resolvedImage = image.startsWith('http')
    ? image
    : `${baseUrl}${image.startsWith('/') ? image : `/${image}`}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description: cleanDesc,
    alternates: noindex ? undefined : buildAlternates(routePath, locale, baseUrl),
    robots: noindex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title: fullSocialTitle,
      description: cleanDesc,
      url: canonicalUrl,
      siteName: dict.brand.name,
      locale: cfg.ogLocale,
      alternateLocale: SUPPORTED_LOCALES.filter((c) => c !== locale).map(
        (c) => LOCALE_CONFIGS[c].ogLocale
      ),
      type: ogType,
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: imageAlt ?? fullSocialTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullSocialTitle,
      description: cleanDesc,
      images: [resolvedImage],
    },
  };
}
