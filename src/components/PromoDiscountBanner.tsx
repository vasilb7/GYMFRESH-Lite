'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { FloatingInput } from '@/components/FloatingField';
import { useStore } from '@/context/StoreContext';

interface PromoDiscountBannerProps {
  onSignUp?: () => void;
}

export const PromoDiscountBanner: React.FC<PromoDiscountBannerProps> = ({ onSignUp }) => {
  const { localeHref, t } = useStore();
  const [showInput, setShowInput] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !email.trim()) return;
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 250));
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowInput(false);
      setEmail('');
    }, 3500);
  };

  const handleAction = () => {
    if (onSignUp) {
      onSignUp();
    } else {
      setShowInput(true);
    }
  };

  return (
    <section className="w-full bg-black text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 text-center font-['Nunito',sans-serif]">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight">
          {t.home.promoDiscountHeadline}
        </h2>

        <p className="text-zinc-200 text-xs sm:text-sm md:text-base font-normal mt-3 sm:mt-4 max-w-xl mx-auto leading-relaxed">
          {t.home.promoDiscountSubtitle}
        </p>

        {!showInput ? (
          <Link
            href="#pro-upgrade"
            onClick={(e) => { e.preventDefault(); handleAction(); }}
            className="mt-4 sm:mt-5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white underline underline-offset-8 decoration-2 hover:text-zinc-300 transition-colors cursor-pointer focus:outline-none"
          >
            {t.home.promoDiscountSignUp}
          </Link>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 w-full max-w-md">
            {submitted ? (
              <span className="text-xs sm:text-sm text-emerald-400 font-semibold block">
                {t.home.promoDiscountSuccess}
              </span>
            ) : (
              <div className="flex items-end border-b-2 border-white pb-1.5 pt-3 gap-2">
                <FloatingInput
                  type="email"
                  autoComplete="email"
                  variant="dark-underline"
                  label={t.footer.emailAddress}
                  value={email}
                  onValueChange={setEmail}
                  required
                  autoFocus
                  containerClassName="flex-1"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-zinc-200 disabled:opacity-75 px-4 py-2 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed shrink-0"
                >
                  {isSubmitting ? (
                    <>
                      <LoadingSpinner tone="dark" />
                      <span>{t.home.promoDiscountClaiming}</span>
                    </>
                  ) : (
                    t.home.promoDiscountClaim
                  )}
                </button>
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
};
