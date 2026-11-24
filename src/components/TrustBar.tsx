'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { useStore } from '@/context/StoreContext';

export const FreeShippingIcon: React.FC<{ className?: string }> = ({ className = 'w-[26px] h-[16px]' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 19"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path
      fill="currentColor"
      d="M5.414 13.09a2.528 2.528 0 1 0 .002 5.056 2.528 2.528 0 0 0-.002-5.056m0 3.869a1.34 1.34 0 1 1 .003-2.68 1.34 1.34 0 0 1-.003 2.68M22.01 13.09a2.53 2.53 0 0 0 0 5.058 2.53 2.53 0 0 0 0-5.058m0 3.869a1.338 1.338 0 1 1 0-2.677 1.338 1.338 0 0 1 0 2.677"
    />
    <path
      fill="currentColor"
      d="M28.213 4.166h3.615v-1.19h-3.615V0H12v12.941h-1.289V3.322H5.156L0 10.662v4.957h1.695A3.723 3.723 0 0 1 5.414 11.9a3.723 3.723 0 0 1 3.719 3.719h9.158A3.723 3.723 0 0 1 22.01 11.9a3.723 3.723 0 0 1 3.719 3.719h2.484V8.926h1.488V7.737h-5.566V6.546h6.508V5.357H25.32V4.168h2.893zM9.519 9.47H2.291l3.484-4.957h3.744z"
    />
  </svg>
);

export const Returns30DaysIcon: React.FC<{ className?: string }> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path
      d="M4.75 10.995C5.164 10.995 5.5 10.659 5.5 10.244V8.74202C5.5 8.05202 6.061 7.49102 6.751 7.49102H17.446L14.725 10.214C14.432 10.507 14.432 10.982 14.725 11.276C14.872 11.423 15.063 11.496 15.256 11.496C15.449 11.496 15.64 11.423 15.787 11.276L19.781 7.27902C20.074 6.98602 20.074 6.51102 19.781 6.21702L15.787 2.21902C15.494 1.92602 15.019 1.92602 14.726 2.21902C14.433 2.51202 14.433 2.98702 14.726 3.28102L17.432 5.98902H6.751C5.234 5.98902 4 7.22402 4 8.74202V10.244C4 10.659 4.336 10.995 4.75 10.995Z"
      fill="currentColor"
    />
    <path
      d="M19.25 12.998C18.836 12.998 18.5 13.334 18.5 13.749V15.259C18.5 15.949 17.939 16.51 17.249 16.51H6.55802L9.27902 13.787C9.57202 13.494 9.57202 13.019 9.27902 12.725C8.98602 12.431 8.51102 12.432 8.21802 12.725L4.22402 16.722C3.93102 17.015 3.93102 17.49 4.22402 17.784L8.21802 21.781C8.36502 21.928 8.55602 22.001 8.74902 22.001C8.94202 22.001 9.13302 21.928 9.28002 21.781C9.57302 21.488 9.57302 21.013 9.28002 20.719L6.57502 18.012H17.25C18.767 18.012 20.001 16.777 20.001 15.259V13.749C20.001 13.334 19.664 12.998 19.25 12.998Z"
      fill="currentColor"
    />
  </svg>
);

export const SecureCheckoutIcon: React.FC<{ className?: string }> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 26 26"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path
      d="M19.7387 12.4293H18.976V9.63289C18.976 5.98133 15.9947 3 12.3431 3C8.69155 3 5.71022 5.98133 5.71022 9.63289V12.4293H4.94756C4.43911 12.4293 4 12.8453 4 13.3769V22.8524C4 23.3609 4.416 23.8 4.94756 23.8H19.7387C20.2471 23.8 20.6862 23.384 20.6862 22.8524V13.3769C20.6862 12.8684 20.2702 12.4293 19.7387 12.4293ZM8.39111 9.63289C8.39111 7.46044 10.1707 5.68089 12.3431 5.68089C14.5156 5.68089 16.2951 7.46044 16.2951 9.63289V12.4293H8.39111V9.63289ZM13.3138 18.4844V20.4951C13.3138 21.0267 12.8747 21.4658 12.3431 21.4658C11.8116 21.4658 11.3724 21.0267 11.3724 20.4951V18.4844C10.9333 18.184 10.6329 17.6524 10.6329 17.0747C10.6329 16.1271 11.3956 15.3644 12.3431 15.3644C13.2907 15.3644 14.0533 16.1271 14.0533 17.0747C14.0533 17.6756 13.7529 18.184 13.3138 18.4844Z"
      fill="currentColor"
    />
  </svg>
);

export const PeopleRateIcon: React.FC<{ className?: string }> = ({ className = 'w-[20px] h-[17px]' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 82.428"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path fill="currentColor" d="M90.702,27.135c-3.131,0-5.673,2.541-5.673,5.661c0,3.119,2.542,5.661,5.673,5.661c3.119,0,5.66-2.542,5.66-5.661 C96.362,29.676,93.821,27.135,90.702,27.135z" />
    <path fill="currentColor" d="M9.31,27.135c-3.131,0-5.673,2.541-5.673,5.661c0,3.119,2.542,5.661,5.673,5.661c3.119,0,5.661-2.542,5.661-5.661 C14.971,29.676,12.429,27.135,9.31,27.135z" />
    <path fill="currentColor" d="M73.853,16.837c-4.648,0-8.418,3.782-8.418,8.431c0,4.643,3.77,8.419,8.418,8.419c4.649,0,8.431-3.776,8.431-8.419 C82.283,20.619,78.502,16.837,73.853,16.837z" />
    <path fill="currentColor" d="M100,68.071h-9.599V50.403c0-3.041-0.892-5.859-2.325-8.31c0.844-0.247,1.711-0.422,2.626-0.422 c5.119,0,9.298,4.179,9.298,9.31V68.071z" />
    <path fill="currentColor" d="M26.147,16.837c-4.649,0-8.431,3.782-8.431,8.431c0,4.643,3.781,8.419,8.431,8.419c4.637,0,8.418-3.776,8.418-8.419 C34.565,20.619,30.784,16.837,26.147,16.837z" />
    <path fill="currentColor" d="M9.31,41.671c0.915,0,1.771,0.175,2.613,0.422c-1.445,2.451-2.324,5.269-2.324,8.31v17.668H0v-17.09 C0,45.851,4.179,41.671,9.31,41.671z" />
    <path fill="currentColor" d="M49.994,0c-6.865,0-12.453,5.588-12.453,12.453c0,6.871,5.588,12.465,12.453,12.465s12.465-5.594,12.465-12.465 C62.459,5.588,56.859,0,49.994,0z" />
    <path fill="currentColor" d="M87.317,74.647H72.612V47.766c0-3.697-0.976-7.136-2.554-10.219c1.205-0.355,2.47-0.608,3.794-0.608 c7.419,0,13.465,6.04,13.465,13.465V74.647z" />
    <path fill="currentColor" d="M27.376,47.766v26.882H12.682V50.403c0-7.425,6.034-13.465,13.465-13.465c1.324,0,2.577,0.253,3.781,0.608 C28.352,40.63,27.376,44.068,27.376,47.766z" />
    <path fill="currentColor" d="M30.459,82.428h39.07V47.766c0-10.773-8.769-19.535-19.535-19.535c-10.779,0-19.535,8.762-19.535,19.535V82.428z" />
  </svg>
);

export const TrustBar: React.FC = () => {
  const { t, formatPrice } = useStore();
  const items = [
    {
      icon: <FreeShippingIcon className="w-[34px] h-[20px]" />,
      text: t.trust.shippingOver.replace(
        '{amount}',
        formatPrice(siteConfig.commerce.freeShippingThreshold)
      ),
    },
    {
      icon: <Returns30DaysIcon className="w-[22px] h-[22px]" />,
      text: t.trust.returns,
    },
    {
      icon: <SecureCheckoutIcon className="w-[22px] h-[22px]" />,
      text: t.trust.secureCheckout,
    },
    {
      icon: <PeopleRateIcon className="w-[24px] h-[20px]" />,
      text: t.trust.happyCustomers,
    },
  ];

  const [mobileOffset, setMobileOffset] = useState(0);
  const visibleMobileCount = 3;
  const maxMobileOffset = Math.max(0, items.length - visibleMobileCount);

  const handleMobilePrev = () => {
    setMobileOffset((prev) => (prev <= 0 ? maxMobileOffset : prev - 1));
  };

  const handleMobileNext = () => {
    setMobileOffset((prev) => (prev >= maxMobileOffset ? 0 : prev + 1));
  };

  return (
    <div className="w-full bg-black text-white">
      {/* Mobile slider: 3 centered icon-above-label slots with left/right arrows */}
      <div className="flex items-center py-4 px-1.5 md:hidden">
        <button
          type="button"
          onClick={handleMobilePrev}
          aria-label="Previous store guarantee"
          className="w-7 h-10 flex items-center justify-center text-white hover:text-zinc-300 transition-colors shrink-0 cursor-pointer focus:outline-none"
        >
          <ChevronLeft size={20} strokeWidth={1.75} />
        </button>

        <div className="flex-1 overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${mobileOffset * (100 / visibleMobileCount)}%)` }}
          >
            {items.map((item) => (
              <div
                key={item.text}
                className="w-1/3 shrink-0 px-1.5 flex flex-col items-center justify-start text-center gap-2"
              >
                <div className="h-6 flex items-center justify-center">{item.icon}</div>
                <span className="text-[9px] leading-[1.25] font-semibold uppercase tracking-[0.06em] text-zinc-100">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleMobileNext}
          aria-label="Next store guarantee"
          className="w-7 h-10 flex items-center justify-center text-white hover:text-zinc-300 transition-colors shrink-0 cursor-pointer focus:outline-none"
        >
          <ChevronRight size={20} strokeWidth={1.75} />
        </button>
      </div>

      {/* Desktop layout: 4 items with centered icon above uppercase label & slanted / dividers */}
      <div className="hidden md:flex max-w-7xl mx-auto items-center justify-between py-4 px-8 lg:px-12">
        {items.map((item, index) => (
          <React.Fragment key={item.text}>
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-2.5 px-4">
              <div className="h-7 flex items-center justify-center">{item.icon}</div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] leading-tight text-white whitespace-nowrap">
                {item.text}
              </span>
            </div>
            {index < items.length - 1 && (
              <span
                aria-hidden="true"
                className="h-12 w-px bg-zinc-700 rotate-[22deg] shrink-0"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
