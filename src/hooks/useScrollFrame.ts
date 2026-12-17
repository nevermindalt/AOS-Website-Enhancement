import { useLayoutEffect, useRef } from 'react';

/**
 * Runs a layout update on mount and on every scroll/resize frame.
 * The callback is intentionally scroll-linked (not one-shot) so CSS/DOM
 * animations reverse naturally when the visitor scrolls back up.
 */
export function useScrollFrame(callback: () => void, enabled = true) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useLayoutEffect(() => {
    if (!enabled) return;

    let raf = 0;

    const run = () => {
      raf = 0;
      callbackRef.current();
    };

    const request = () => {
      if (!raf) raf = window.requestAnimationFrame(run);
    };

    callbackRef.current();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);

    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [enabled]);
}
