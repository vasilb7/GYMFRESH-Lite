'use client';

import React from 'react';

interface ToastProps {
  message: string;
  subMessage?: string;
  variant?: 'success' | 'error';
  isVisible: boolean;
  onClose: () => void;
  closeLabel?: string;
}

const TOAST_NOISE_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.24'/%3E%3C/svg%3E\")";

export const Toast: React.FC<ToastProps> = ({
  message,
  subMessage,
  variant = 'success',
  isVisible,
  onClose,
  closeLabel = 'CLOSE',
}) => {
  if (!isVisible) return null;

  const isError = variant === 'error';
  const accentBg = isError ? 'bg-[#EC5D52]' : 'bg-[#51C449]';

  return (
    <div
      role="status"
      aria-live="polite"
      style={{ transform: 'translate3d(0, 0, 0)' }}
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-auto sm:min-w-[380px] max-w-[440px] rounded-md overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.14)] border border-white/65 ring-1 ring-black/5 flex items-stretch font-['Nunito',sans-serif] backdrop-blur-md"
    >
      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.84) 0%, rgba(244,244,246,0.70) 55%, rgba(255,255,255,0.80) 100%)',
        }}
        className="absolute inset-0 pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{ backgroundImage: TOAST_NOISE_DATA_URI }}
        className="absolute inset-0 opacity-25 mix-blend-multiply pointer-events-none"
      />

      <div
        className={`relative z-10 w-16 sm:w-[74px] shrink-0 flex items-center justify-center ${accentBg}`}
      >
        {isError ? (
          <svg
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="w-8 h-8 text-white"
          >
            <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="M13 13l10 10M23 13l-10 10"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="w-8 h-8 text-white"
          >
            <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="m11.5 18.5 4.2 4.2 8.8-8.8"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      <div className="relative z-10 flex-1 min-w-0 px-4 sm:px-5 py-3.5 flex flex-col justify-center">
        <p className="text-[15px] sm:text-[17px] font-medium text-black leading-snug">
          {message}
        </p>
        {subMessage && (
          <p className="text-xs sm:text-[13px] font-medium text-black mt-0.5 leading-snug">
            {subMessage}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="relative z-10 shrink-0 px-4 sm:px-5 border-l border-zinc-200/75 text-[11px] font-bold uppercase tracking-[0.08em] text-black cursor-pointer flex items-center justify-center focus:outline-none"
      >
        {closeLabel}
      </button>
    </div>
  );
};
