import type { Metadata } from 'next';
import '@/index.css';
import { siteConfig } from '@/config/site.config';

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  robots: {
    index: false,
    follow: false,
  },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#ECECEC] text-black flex items-center justify-center p-6 font-sans">
        <main className="max-w-md w-full text-left space-y-5">
          <h1 className="text-7xl font-black leading-none tracking-tight">404</h1>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#111]">
            OOPS! PAGE NOT FOUND
          </p>
          <div className="flex flex-col items-start gap-3 pt-2">
            <a
              href="/en"
              className="w-[220px] min-h-[48px] bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center"
            >
              BACK TO HOME
            </a>
            <a
              href={siteConfig.proUpgradeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-[220px] min-h-[48px] bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center"
            >
              GET GYMFRESH PRO
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
