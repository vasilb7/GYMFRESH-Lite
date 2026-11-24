import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site.config';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  const initials = siteConfig.store.name
    .replace(/[^A-Za-z]/g, '')
    .slice(0, 2)
    .toUpperCase() || 'GF';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: siteConfig.theme.primaryColor || '#000000',
          color: '#ffffff',
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: '-0.04em',
          fontFamily: 'sans-serif',
        }}
      >
        {initials}
      </div>
    ),
    {
      ...size,
    }
  );
}
