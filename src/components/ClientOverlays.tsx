'use client';

import React, { useEffect } from 'react';
import { useStore } from '@/context/StoreContext';
import { Toast } from '@/components/Toast';
import { MobileMenu } from '@/components/MobileMenu';
import { ProUpgradeBanner } from '@/components/ProUpgradeBanner';

function useDialogScrollLock() {
  const { isMenuOpen } = useStore();

  useEffect(() => {
    if (!isMenuOpen) return;
    document.documentElement.classList.add('modal-scroll-locked');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.classList.remove('modal-scroll-locked');
      document.body.style.overflow = prevOverflow;
    };
  }, [isMenuOpen]);
}

export const ClientOverlays: React.FC = () => {
  const { isMenuOpen, setIsMenuOpen, toast, hideToast, t } = useStore();
  useDialogScrollLock();

  return (
    <>
      <Toast
        isVisible={toast.isVisible}
        message={toast.message}
        subMessage={toast.subMessage}
        variant={toast.variant}
        onClose={hideToast}
        closeLabel={t.pdpCoupon.closeAction}
      />

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      <ProUpgradeBanner />
    </>
  );
};
