'use client';

import React, { useEffect } from 'react';
import '@/index.css';
import { ErrorStatusPage, resolveErrorStatusCode } from '@/components/ErrorStatusPage';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="m-0 bg-[#EAEAEA] text-[#18181B]">
        <ErrorStatusPage code={resolveErrorStatusCode(error)} onRetry={reset} />
      </body>
    </html>
  );
}
