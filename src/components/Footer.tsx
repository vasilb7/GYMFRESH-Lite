/** GYMFRESH Lite storefront theme by VB CREATIVE / Васил Бенков (Vasil Benkov). All rights reserved. */
'use client';

import React, { useState } from 'react';
import { ArrowUp, ArrowRight } from 'lucide-react';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { FloatingInput } from '@/components/FloatingField';
import { siteConfig } from '@/config/site.config';
import { useStore } from '@/context/StoreContext';
import { FooterCrowdCanvas } from '@/components/FooterCrowdCanvas';

const PAYMENT_ICONS = [
  { name: 'Visa', src: '/assets/icons/svg/payment/Visa.svg' },
  { name: 'Mastercard', src: '/assets/icons/svg/payment/Mastercard.svg' },
  { name: 'American Express', src: '/assets/icons/svg/payment/American Express.svg' },
  { name: 'Apple Pay', src: '/assets/icons/svg/payment/Apple Pay.svg' },
  { name: 'PayPal', src: '/assets/icons/svg/payment/Paypal.svg' },
];

export const Footer: React.FC = () => {
  const { t, notifyProFeature, scrollTo } = useStore();
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubscribing || !email.trim()) return;
    setIsSubscribing(true);
    await new Promise((resolve) => setTimeout(resolve, 250));
    setIsSubscribing(false);
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3500);
  };

  return (
    <footer className="w-full bg-white pt-6 sm:pt-10 pb-0 px-2 sm:px-4 md:px-5 lg:px-6 font-['Nunito',sans-serif] overflow-x-hidden">
      <div className="w-full max-w-[1880px] mx-auto bg-black text-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden pt-8 sm:pt-14 px-6 sm:px-10 md:px-14 lg:px-16 xl:px-20 border border-zinc-900 flex flex-col justify-between">
        {/* Top Header Row: Slogan & Back to Top Button */}
        <div className="flex items-start justify-between pb-8 sm:pb-12 border-b border-zinc-800/90 gap-4">
          <div className="space-y-1.5">
            <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-zinc-300 uppercase">
              {t.footer.officialStore}
            </span>
            <h3 className="text-xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-white leading-tight">
              {t.footer.slogan}
            </h3>

            <div className="hidden md:flex items-center gap-2.5 pt-3.5 flex-wrap">
              {PAYMENT_ICONS.map((p) => (
                <img
                  key={p.name}
                  src={p.src}
                  alt={p.name}
                  width={44}
                  height={28}
                  className="h-6 sm:h-7 w-auto object-contain rounded-xs"
                  loading="lazy"
                />
              ))}
            </div>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-black hover:bg-zinc-200 transition-colors flex items-center justify-center cursor-pointer shadow-md shrink-0 focus:outline-none"
          >
            <ArrowUp size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Middle Navigation & Information Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 pt-10 sm:pt-14 pb-4 sm:pb-6 text-sm leading-relaxed">
          {/* Column 1: SHOP SHOWCASE */}
          <div className="space-y-4">
            <h4 className="text-[11px] sm:text-sm font-bold uppercase tracking-wider sm:tracking-[0.2em] text-white h-8 sm:h-9 flex items-end pb-1.5 border-b border-zinc-800/80">
              {t.footer.shopHeading}
            </h4>
            <ul className="space-y-3 text-zinc-200">
              <li>
                <a
                  href="#featured-drops"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('featured-drops');
                  }}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5"
                >
                  {t.footer.allProducts}
                </a>
              </li>
              <li>
                <a
                  href="#softsense-collection"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('softsense-collection');
                  }}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5"
                >
                  {t.footer.trainingSets}
                </a>
              </li>
              <li>
                <a
                  href="#new-arrivals"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('new-arrivals');
                  }}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5"
                >
                  {t.footer.leggings}
                </a>
              </li>
              <li>
                <a
                  href="#trending-now"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('trending-now');
                  }}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5"
                >
                  {t.footer.sportsBras}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={notifyProFeature}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5 text-left cursor-pointer"
                >
                  {t.liteBanner.cta}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: HELP & SUPPORT (Pro Features Link to Upgrade Section) */}
          <div className="space-y-4">
            <h4 className="text-[11px] sm:text-sm font-bold uppercase tracking-wider sm:tracking-[0.2em] text-white h-8 sm:h-9 flex items-end pb-1.5 border-b border-zinc-800/80 whitespace-nowrap">
              {t.footer.helpHeading}
            </h4>
            <ul className="space-y-3 text-zinc-200">
              <li>
                <button
                  type="button"
                  onClick={notifyProFeature}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5 text-left cursor-pointer"
                >
                  {t.footer.faq}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={notifyProFeature}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5 text-left cursor-pointer"
                >
                  {t.footer.shippingDelivery}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={notifyProFeature}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5 text-left cursor-pointer"
                >
                  {t.footer.returnsExchanges}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={notifyProFeature}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5 text-left cursor-pointer"
                >
                  {t.footer.trackOrder}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={notifyProFeature}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5 text-left cursor-pointer"
                >
                  {t.footer.contactUs}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: COMPANY */}
          <div className="space-y-4">
            <h4 className="text-[11px] sm:text-sm font-bold uppercase tracking-wider sm:tracking-[0.2em] text-white h-8 sm:h-9 flex items-end pb-1.5 border-b border-zinc-800/80">
              {t.footer.companyHeading}
            </h4>
            <ul className="space-y-3 text-zinc-200">
              <li>
                <button
                  type="button"
                  onClick={notifyProFeature}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5 text-left cursor-pointer"
                >
                  {t.footer.aboutBrand}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={notifyProFeature}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5 text-left cursor-pointer"
                >
                  {t.footer.myAccount}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={notifyProFeature}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5 text-left cursor-pointer"
                >
                  {t.footer.wishlist}
                </button>
              </li>
              <li>
                <a
                  href={siteConfig.proUpgradeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors inline-block py-0.5"
                >
                  {t.liteBanner.navPro}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: CONTACT */}
          <div className="space-y-4">
            <h4 className="text-[11px] sm:text-sm font-bold uppercase tracking-wider sm:tracking-[0.2em] text-white h-8 sm:h-9 flex items-end pb-1.5 border-b border-zinc-800/80">
              {t.footer.contactHeading}
            </h4>
            <div className="space-y-3 text-zinc-200">
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-zinc-300 font-semibold mb-0.5">
                  {t.footer.email}
                </span>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-white hover:text-zinc-300 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-zinc-300 font-semibold mb-0.5">
                  {t.footer.phone}
                </span>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                  className="text-white hover:text-zinc-300 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-zinc-300 font-semibold mb-0.5">
                  {t.footer.hours}
                </span>
                <span className="text-zinc-300 font-medium text-xs sm:text-sm whitespace-nowrap block">
                  {t.footerExtra.hoursValue}
                </span>
              </div>
            </div>
          </div>

          {/* Column 5: NEWSLETTER */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-4">
            <h4 className="text-[11px] sm:text-sm font-bold uppercase tracking-wider sm:tracking-[0.2em] text-white h-8 sm:h-9 flex items-end pb-1.5 border-b border-zinc-800/80">
              {t.footer.newsletterHeading}
            </h4>
            <p className="text-zinc-300 text-sm leading-relaxed">{t.footer.newsletterSubtitle}</p>
            <form onSubmit={handleSubscribe} className="pt-4">
              <div className="border-b border-zinc-600 focus-within:border-white transition-colors pb-1">
                <FloatingInput
                  id="footer-newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  variant="dark-underline"
                  label={t.footer.emailAddress}
                  value={email}
                  onValueChange={setEmail}
                  required
                  rightAdornment={
                    <button
                      type="submit"
                      disabled={isSubscribing}
                      aria-busy={isSubscribing}
                      aria-label="Subscribe to newsletter"
                      className="p-1 text-zinc-300 hover:text-white disabled:opacity-60 transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      {isSubscribing ? <LoadingSpinner tone="light" /> : <ArrowRight size={18} />}
                    </button>
                  }
                />
              </div>
              {subscribed && (
                <span className="block text-xs text-emerald-400 mt-2.5 font-medium">
                  {t.footer.subscribed}
                </span>
              )}
            </form>
          </div>
        </div>

        {/* Giant Typography Wordmark */}
        <div className="w-full pt-1 sm:pt-2 pb-1 sm:pb-3 overflow-hidden flex items-center justify-center">
          <svg
            viewBox="0 0 1000 135"
            className="w-full h-auto select-none pointer-events-none"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <text
              x="500"
              y="115"
              textAnchor="middle"
              fill="#FFFFFF"
              fontWeight="900"
              fontSize="148"
              letterSpacing="-3"
              fontFamily="'Nunito', sans-serif"
            >
              GYMFRESH
            </text>
          </svg>
        </div>
      </div>

      {/* Text Outside & Below the Card */}
      <div className="w-full max-w-[1640px] mx-auto px-3 sm:px-6 pt-5 pb-2 flex flex-col md:flex-row items-center justify-between text-center md:text-left text-[10px] sm:text-xs font-medium text-zinc-700 tracking-[0.06em] sm:tracking-wider gap-3 md:gap-4">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1">
          <span>{t.footer.copyright}</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-black">{t.footer.createdBy}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-zinc-700">
          <a
            href={siteConfig.proUpgradeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap hover:text-black transition-colors underline-offset-4 hover:underline"
          >
            {t.liteBanner.cta}
          </a>
        </div>

        <div className="flex md:hidden items-center justify-center gap-2 flex-wrap pt-1">
          {PAYMENT_ICONS.map((p) => (
            <img
              key={`mobile-${p.name}`}
              src={p.src}
              alt={p.name}
              width={44}
              height={28}
              className="h-6 w-auto object-contain rounded-xs"
              loading="lazy"
            />
          ))}
        </div>
      </div>

      <FooterCrowdCanvas />
    </footer>
  );
};
