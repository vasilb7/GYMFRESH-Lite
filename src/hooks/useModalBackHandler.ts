'use client';

import { useEffect, useRef } from 'react';
import { scrollMemoryRuntime } from '@/lib/scrollMemory';

/**
 * Intercepts browser & device back buttons (Android hardware back, iOS swipe-back,
 * desktop browser back button) so that pressing back closes the active modal/drawer
 * instead of navigating away from the website or losing page scroll memory.
 */
export function useModalBackHandler(
  isOpen: boolean,
  onClose: () => void,
  modalId: string
) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const pushedTokenRef = useRef<string | null>(null);
  const openedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (isOpen) {
      if (!pushedTokenRef.current) {
        const token = `modal_${modalId}_${Date.now()}`;
        pushedTokenRef.current = token;
        openedPathRef.current = window.location.pathname;
        scrollMemoryRuntime.activeModalTokens.add(token);
        const currentState =
          window.history.state && typeof window.history.state === 'object'
            ? window.history.state
            : {};
        window.history.pushState({ ...currentState, gymfresh_modal: token }, '');
      }

      const handlePopState = (event: PopStateEvent) => {
        if (pushedTokenRef.current) {
          const token = pushedTokenRef.current;
          pushedTokenRef.current = null;
          openedPathRef.current = null;
          scrollMemoryRuntime.activeModalTokens.delete(token);
          event.stopImmediatePropagation();
          onCloseRef.current();
        }
      };

      window.addEventListener('popstate', handlePopState, true);

      return () => {
        window.removeEventListener('popstate', handlePopState, true);
      };
    } else {
      // Modal closed via UI interaction (close button, backdrop, ESC, etc.)
      if (pushedTokenRef.current) {
        const token = pushedTokenRef.current;
        const openedPath = openedPathRef.current;
        pushedTokenRef.current = null;
        openedPathRef.current = null;
        scrollMemoryRuntime.activeModalTokens.delete(token);

        // Only pop our synthetic entry if still on the same route (never fight navigation)
        if (
          window.location.pathname === openedPath &&
          window.history.state?.gymfresh_modal === token
        ) {
          scrollMemoryRuntime.pendingSyntheticModalBack += 1;
          window.history.back();
        }
      }
    }
  }, [isOpen, modalId]);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      if (pushedTokenRef.current) {
        const token = pushedTokenRef.current;
        const openedPath = openedPathRef.current;
        pushedTokenRef.current = null;
        openedPathRef.current = null;
        scrollMemoryRuntime.activeModalTokens.delete(token);
        if (
          typeof window !== 'undefined' &&
          window.location.pathname === openedPath &&
          window.history.state?.gymfresh_modal === token
        ) {
          scrollMemoryRuntime.pendingSyntheticModalBack += 1;
          window.history.back();
        }
      }
    };
  }, []);
}

