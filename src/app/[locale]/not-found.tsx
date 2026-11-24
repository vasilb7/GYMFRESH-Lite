'use client';

import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { useStore } from '@/context/StoreContext';

const MOBILE_NOISE_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.18'/%3E%3C/svg%3E\")";

export default function LocalizedNotFoundPage() {
  const { t, localeHref } = useStore();

  return (
    <main className="relative w-full min-h-[100dvh] bg-[#ECECEC] overflow-hidden flex items-center font-['Nunito',sans-serif]">
      <Image
        src="/assets/404/error-not-found.jpg"
        alt={t.system.notFound.heading}
        fill
        priority
        sizes="100vw"
        className="
          object-cover object-[72%_center] md:object-center
          blur-[4px] md:blur-none scale-[1.03] md:scale-100 select-none pointer-events-none
        "
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/55 to-white/25 md:bg-gradient-to-r md:from-white/35 md:via-transparent md:to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{ backgroundImage: MOBILE_NOISE_DATA_URI }}
        className="absolute inset-0 md:hidden opacity-75 mix-blend-multiply pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-[1640px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-14 sm:py-20">
        <div className="max-w-md space-y-5 sm:space-y-6">
          <h1 className="text-7xl sm:text-8xl lg:text-[128px] font-black leading-none tracking-tight text-black">
            {t.system.notFound.code}
          </h1>

          <p className="text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-[#111]">
            {t.system.notFound.heading}
          </p>

          <div className="flex flex-col items-start gap-3.5 pt-2">
            <Link
              href={localeHref('/')}
              className="w-[220px] sm:w-[240px] min-h-[48px] bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center rounded-none transition-colors"
            >
              {t.system.notFound.backHome}
            </Link>
            <a
              href={siteConfig.proUpgradeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-[220px] sm:w-[240px] min-h-[48px] bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center rounded-none transition-colors"
            >
              {t.liteBanner.cta}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
