import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site.config';
import { LOCALE_CONFIGS, SUPPORTED_LOCALES } from '@/lib/i18n';

function buildSitemapAlternates(baseUrl: string, routeSuffix: string) {
  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    languages[LOCALE_CONFIGS[loc].hreflang] = `${baseUrl}/${loc}${routeSuffix}`;
  }
  languages['x-default'] = `${baseUrl}/en${routeSuffix}`;
  return { languages };
}

const BUILD_LAST_MODIFIED = new Date(
  process.env.NEXT_PUBLIC_BUILD_DATE || '2026-11-24T00:00:00.000Z'
);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.store.url.replace(/\/$/, '');
  const alternates = buildSitemapAlternates(baseUrl, '');

  return SUPPORTED_LOCALES.map((loc) => ({
    url: `${baseUrl}/${loc}`,
    lastModified: BUILD_LAST_MODIFIED,
    changeFrequency: 'daily',
    priority: 1.0,
    alternates,
  }));
}
