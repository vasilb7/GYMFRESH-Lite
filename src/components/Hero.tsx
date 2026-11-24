'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/config/site.config';
import { useStore } from '@/context/StoreContext';

interface HeroProps {
  onShopCollection?: () => void;
  onSeeWhatsNew: () => void;
}

const MOSAIC_CELLS = [
  // Row 1
  { id: 'r1c1', type: 'video' },
  { id: 'r1c2', type: 'video' },
  { id: 'r1c3', type: 'video' },
  { id: 'r1c4', type: 'inset-accent' },
  // Row 2
  { id: 'r2c1', type: 'inset-accent' },
  { id: 'r2c2', type: 'video' },
  { id: 'r2c3', type: 'video' },
  { id: 'r2c4', type: 'video' },
  // Row 3
  { id: 'r3c1', type: 'solid-accent' },
  { id: 'r3c2', type: 'video' },
  { id: 'r3c3', type: 'video' },
  { id: 'r3c4', type: 'video' },
  // Row 4
  { id: 'r4c1', type: 'video' },
  { id: 'r4c2', type: 'video' },
  { id: 'r4c3', type: 'video' },
  { id: 'r4c4', type: 'corner-accent' },
] as const;

const HERO_FEATURE_ICON_PATHS = [
  '/assets/icons/svg/hero/1.svg',
  '/assets/icons/svg/hero/2.svg',
  '/assets/icons/svg/hero/3.svg',
] as const;

export const Hero: React.FC<HeroProps> = ({ onSeeWhatsNew }) => {
  const { formatPrice, notifyProFeature, t } = useStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [posterDismissed, setPosterDismissed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const startReadyVideo = React.useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    setIsVideoReady(true);
    if (vid.paused) {
      vid.play().catch(() => { });
    }
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid && vid.readyState >= 4) {
      startReadyVideo();
    }
  }, [startReadyVideo]);

  useEffect(() => {
    if (!isVideoReady || videoFailed) return;
    const timer = window.setTimeout(() => {
      setPosterDismissed(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [isVideoReady, videoFailed]);

  return (
    <section className="w-full bg-white text-black pt-4 pb-6 sm:pt-6 sm:pb-8 lg:py-8 xl:py-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-6 sm:gap-8 lg:gap-10 xl:gap-12">
          {/* Left Side: 4x4 Square Mosaic Mask over Continuous Hero Video */}
          <div className="w-full max-w-[420px] sm:max-w-[460px] lg:max-w-[440px] xl:max-w-[490px] 2xl:max-w-[530px] mx-auto lg:mx-0 shrink-0">
            <div className="relative w-full aspect-square overflow-hidden bg-zinc-900 select-none">
              {/* First frame extracted from Hero.mp4; kept mounted only until full video is buffered */}
              {(!posterDismissed || videoFailed) && (
                <Image
                  src="/assets/hero/hero-first-frame.webp"
                  alt={t.brand.name}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="object-cover object-top"
                />
              )}
              {!videoFailed && (
                <video
                  ref={videoRef}
                  src="/assets/hero/Hero.mp4"
                  preload="auto"
                  muted
                  loop
                  playsInline
                  onCanPlayThrough={startReadyVideo}
                  onError={() => {
                    setVideoFailed(true);
                    setIsVideoReady(false);
                    setPosterDismissed(false);
                  }}
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 ${isVideoReady ? 'opacity-100' : 'opacity-0'
                    }`}
                />
              )}

              {/* 4x4 Grid Overlay with Crisp White Dividers & Geometric Accent Tiles */}
              <div
                className="relative z-10 grid grid-cols-4 grid-rows-4 w-full h-full"
                aria-hidden="true"
              >
                {MOSAIC_CELLS.map((cell) => {
                  if (cell.type === 'inset-accent') {
                    return (
                      <div
                        key={cell.id}
                        className="relative border-[2px] sm:border-[3px] lg:border-[3.5px] border-white flex items-center justify-center overflow-hidden"
                      >
                        <div className="w-[100%] h-[100%] rounded-lg shadow-[0_0_0_999px_#ffffff]" />
                      </div>
                    );
                  }

                  if (cell.type === 'solid-accent') {
                    return (
                      <div
                        key={cell.id}
                        className="border-[2px] sm:border-[3px] lg:border-[3.1px] border-white"
                      />
                    );
                  }

                  if (cell.type === 'corner-accent') {
                    return (
                      <div
                        key={cell.id}
                        className="bg-white border-[2px] sm:border-[3px] lg:border-[3.5px] border-white flex items-end justify-end"
                      >
                        <div className="w-[100%] h-[100%] rounded-lg bg-[#000000] flex items-center justify-center p-1 sm:p-1.5">
                          <img
                            src="/assets/icons/svg/logo.svg"
                            alt=""
                            width={94}
                            height={94}
                            className="w-[75%] h-[75%] object-contain filter brightness-0 invert select-none pointer-events-none"
                          />
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={cell.id}
                      className="bg-transparent border-[2px] sm:border-[3px] lg:border-[3.5px] border-white"
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side: Aligned Editorial Headline, Structured Brand Copy & Bottom CTA Row */}
          <div className="w-full flex-1 flex flex-col justify-between gap-4 sm:gap-5 lg:gap-4">
            <h1 className="uppercase text-black font-normal tracking-[-0.02em] leading-[0.98] text-[36px] sm:text-5xl md:text-[54px] lg:text-[46px] xl:text-[56px] 2xl:text-[62px]">
              <span className="block">{t.hero.headlineLine1}</span>
              <span className="block mt-1.5 sm:mt-2">{t.hero.headlineLine2}</span>
            </h1>

            {/* Structured Brand Summary + SVG Feature Highlights + Store Guarantees */}
            <div className="space-y-3.5 sm:space-y-4 max-w-2xl">
              <p className="text-[17px] sm:text-[19px] lg:text-[20px] xl:text-[21px] font-semibold text-black leading-[1.45]">
                {t.hero.leadStatement}
              </p>

              <div className="pt-3 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-7 items-start">
                <ul className="space-y-2.5 m-0 p-0 list-none">
                  {t.hero.highlights.map((label, idx) => (
                    <li
                      key={label}
                      className="flex items-start gap-2.5 text-[14px] sm:text-[15px] lg:text-[15.5px] text-zinc-900 font-medium leading-[1.4]"
                    >
                      <img
                        src={HERO_FEATURE_ICON_PATHS[idx % HERO_FEATURE_ICON_PATHS.length]}
                        alt=""
                        width={20}
                        height={20}
                        aria-hidden="true"
                        className="w-[20px] h-[20px] object-contain shrink-0 mt-0.5 select-none"
                      />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col items-start">
                  <p className="text-[14px] sm:text-[15px] lg:text-[15.5px] text-zinc-900 font-medium leading-[1.55]">
                    {t.common.freeShippingBanner.replace(
                      '{amount}',
                      formatPrice(siteConfig.commerce.freeShippingThreshold)
                    )}. {t.common.returnsPolicy}.
                  </p>

                  <button
                    type="button"
                    onClick={notifyProFeature}
                    className="mt-2.5 inline-block text-[14px] sm:text-[15px] font-semibold text-black underline underline-offset-4 hover:text-zinc-600 transition-colors cursor-pointer"
                  >
                    {t.hero.brandStoryLink}
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom CTA Row: Larger Primary Black CTA + Larger Secondary Mirrored CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <Link
                href="#featured-drops"
                className="bg-[#000000] text-white hover:bg-zinc-800 border border-[#000000] text-[13px] sm:text-[14px] font-bold uppercase tracking-[0.16em] px-9 sm:px-10 py-4 sm:py-[17px] min-h-[54px] rounded-none rounded-tr-[26px] rounded-bl-[26px] transition-colors duration-200 cursor-pointer text-center whitespace-nowrap inline-flex items-center justify-center"
              >
                {t.common.shopNow}
              </Link>

              <button
                type="button"
                onClick={onSeeWhatsNew}
                className="bg-white text-[#000000] hover:bg-zinc-100 border border-[#000000] text-[13px] sm:text-[14px] font-bold uppercase tracking-[0.16em] px-9 sm:px-10 py-4 sm:py-[17px] min-h-[54px] rounded-none rounded-tl-[26px] rounded-br-[26px] transition-colors duration-200 cursor-pointer text-center whitespace-nowrap inline-flex items-center justify-center focus:outline-none"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
