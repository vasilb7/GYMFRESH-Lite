import { NextRequest, NextResponse } from 'next/server';
import {
  DEFAULT_LOCALE,
  isValidLocale,
  LOCALE_COOKIE,
  LocaleCode,
} from '@/lib/i18n';

const BOT_UA_RE =
  /googlebot|bingbot|yandex|duckduckbot|baiduspider|applebot|slurp|facebookexternalhit|twitterbot/i;

function resolvePreferredLocale(request: NextRequest): LocaleCode {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value?.toLowerCase();
  if (isValidLocale(cookieLocale)) {
    return cookieLocale;
  }

  const countryHeader = (
    request.headers.get('cf-ipcountry') ||
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('x-country-code') ||
    ''
  )
    .trim()
    .toUpperCase();
  if (countryHeader === 'BG') return 'bg';
  if (countryHeader === 'PL') return 'pl';
  if (countryHeader === 'US') return 'en';

  const acceptLang = request.headers.get('accept-language')?.toLowerCase() ?? '';
  if (acceptLang.includes('bg')) return 'bg';
  if (acceptLang.includes('pl')) return 'pl';

  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Never intercept API endpoints, Next internals, static assets, or SEO/icon metadata files
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/assets') ||
    pathname.startsWith('/apple-icon') ||
    pathname === '/manifest.webmanifest' ||
    pathname === '/sitemap.xml' ||
    pathname === '/robots.txt' ||
    pathname === '/favicon.ico' ||
    /\.[^/]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const ua = request.headers.get('user-agent') || '';
  const isBot = BOT_UA_RE.test(ua);

  const firstSegment = pathname.split('/')[1]?.toLowerCase();
  if (isValidLocale(firstSegment)) {
    // Normalize uppercase locale prefixes (e.g. /BG -> /bg) cleanly via 308 redirect
    if (pathname.split('/')[1] !== firstSegment) {
      const rest = pathname.slice(1 + firstSegment.length);
      const normalizedUrl = new URL(`/${firstSegment}${rest}${search}`, request.url);
      return NextResponse.redirect(normalizedUrl, 308);
    }

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-next-locale', firstSegment);

    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });

    // Preserve CDN caching on initial un-cookied GETs & bots; only sync cookie if already set to a different locale
    const existingCookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
    if (!isBot && existingCookieLocale && existingCookieLocale !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE, firstSegment, {
        path: '/',
        maxAge: 60 * 60 * 24 * 365,
        sameSite: 'lax',
        secure: request.nextUrl.protocol === 'https:',
      });
    }
    return response;
  }

  const preferred = resolvePreferredLocale(request);
  const localizedPathname = pathname === '/' ? `/${preferred}` : `/${preferred}${pathname}`;
  const redirectUrl = new URL(`${localizedPathname}${search}`, request.url);
  const response = NextResponse.redirect(redirectUrl, 307);
  response.headers.set('Vary', 'Accept-Language, Cookie');
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|assets|apple-icon|manifest\\.webmanifest|sitemap\\.xml|robots\\.txt|favicon\\.ico).*)',
  ],
};
