import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site.config';
import { DEFAULT_LOCALE } from '@/lib/i18n';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.store.name,
    short_name: siteConfig.store.name,
    description: siteConfig.store.description,
    start_url: `/${DEFAULT_LOCALE}`,
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: siteConfig.theme.primaryColor,
    icons: [
      {
        src: siteConfig.store.logo.favicon,
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: siteConfig.store.logo.icon,
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
