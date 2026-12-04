'use client';

import React, { useEffect, useState } from 'react';
import { Home, RotateCw } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import {
  DEFAULT_LOCALE,
  extractLocaleFromPathname,
  getDictionary,
  isValidLocale,
  LOCALE_COOKIE,
  LocaleCode,
} from '@/lib/i18n';

export type ErrorStatusCode = '400' | '401' | '403' | '429' | '500' | '502' | '503' | '504';

const KNOWN_ERROR_CODES: readonly ErrorStatusCode[] = [
  '400',
  '401',
  '403',
  '429',
  '500',
  '502',
  '503',
  '504',
];

export function resolveErrorStatusCode(error: unknown): ErrorStatusCode {
  if (error && typeof error === 'object') {
    const errObj = error as { status?: unknown; statusCode?: unknown; message?: unknown; digest?: unknown };
    const statusCandidate = String(errObj.status ?? errObj.statusCode ?? '');
    if (KNOWN_ERROR_CODES.includes(statusCandidate as ErrorStatusCode)) {
      return statusCandidate as ErrorStatusCode;
    }
    const text = `${String(errObj.message ?? '')} ${String(errObj.digest ?? '')}`;
    const match = text.match(/\b(400|401|403|429|500|502|503|504)\b/);
    if (match && KNOWN_ERROR_CODES.includes(match[1] as ErrorStatusCode)) {
      return match[1] as ErrorStatusCode;
    }
  }
  return '500';
}

interface ErrorStatusPageProps {
  code?: ErrorStatusCode;
  locale?: string;
  onRetry?: () => void;
}

export function ErrorStatusPage({
  code = '500',
  locale: propLocale,
  onRetry,
}: ErrorStatusPageProps) {
  const [clientLocale, setClientLocale] = useState<LocaleCode>(() =>
    isValidLocale(propLocale) ? propLocale : DEFAULT_LOCALE
  );

  useEffect(() => {
    if (isValidLocale(propLocale)) {
      setClientLocale(propLocale);
      return;
    }
    if (typeof window !== 'undefined') {
      const fromPath = extractLocaleFromPathname(window.location.pathname);
      if (fromPath) {
        setClientLocale(fromPath);
        return;
      }
      const match = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`));
      const cookieLocale = match ? decodeURIComponent(match[1]) : null;
      if (isValidLocale(cookieLocale)) {
        setClientLocale(cookieLocale);
      }
    }
  }, [propLocale]);

  const dict = getDictionary(clientLocale);
  const errDict = dict.system.error;
  const codeCopy = errDict.codes[code] ?? errDict.codes['500'];
  const homeHref = `/${clientLocale}`;

  const handleReload = () => {
    if (onRetry) {
      onRetry();
    }
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  return (
    <main className="min-h-[100dvh] w-full bg-[#EAEAEA] text-[#18181B] flex items-center justify-center px-5 py-12 sm:px-10 font-['Nunito',sans-serif]">
      <div className="w-full max-w-[1040px] flex flex-col md:flex-row items-center md:items-end justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-12">
        <div className="shrink-0 flex items-center justify-center">
          <img
            src="/assets/icons/svg/status-error.svg"
            alt={`HTTP ${code}`}
            width={440}
            height={440}
            className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[380px] md:h-[380px] lg:w-[440px] lg:h-[440px] object-contain select-none"
          />
        </div>

        <div className="w-full md:w-auto flex flex-col items-center text-center md:items-start md:text-left pb-0 md:pb-5">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#3F3F46] mb-2.5">
            HTTP {code}
          </span>

          <h1 className="text-[36px] sm:text-[46px] md:text-[52px] lg:text-[60px] font-black leading-[1.06] tracking-[-0.025em] text-[#27272A]">
            {codeCopy.lines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </h1>

          <div className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-[17px] font-medium text-[#18181B] leading-relaxed max-w-[440px]">
            <p>{codeCopy.description}</p>
            <p className="mt-1">
              {errDict.contactPrefix}{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-[#1D4ED8] hover:underline font-semibold"
              >
                {siteConfig.contact.email}
              </a>
            </p>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full max-w-[300px] sm:max-w-none sm:w-auto">
            <button
              type="button"
              onClick={handleReload}
              className="min-h-[50px] sm:min-h-[54px] px-8 bg-[#111111] hover:bg-[#27272A] text-white text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2.5 rounded-none transition-colors cursor-pointer"
            >
              <RotateCw size={16} strokeWidth={2.2} aria-hidden="true" />
              <span>{errDict.reload}</span>
            </button>

            <a
              href={homeHref}
              className="min-h-[50px] sm:min-h-[54px] px-8 border-2 border-[#111111] bg-white hover:bg-[#F4F4F5] text-[#111111] text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2.5 rounded-none transition-colors"
            >
              <Home size={16} strokeWidth={2.2} aria-hidden="true" />
              <span>{errDict.home}</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
