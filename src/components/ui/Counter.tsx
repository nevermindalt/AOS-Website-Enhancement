import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface CounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function Counter({ target, decimals = 0, prefix, suffix, duration = 1600, className }: CounterProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const format = (value: number) => (decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString());

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      element.textContent = format(target);
      return;
    }

    let frame = 0;
    let running = false;

    const animate = () => {
      cancelAnimationFrame(frame);
      running = true;
      const start = performance.now();

      const step = (now: number) => {
        const elapsed = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        element.textContent = format(target * eased);

        if (elapsed < 1) {
          frame = requestAnimationFrame(step);
        } else {
          running = false;
          element.textContent = format(target);
        }
      };

      frame = requestAnimationFrame(step);
    };

    // Replays every time the counter enters the viewport, from either direction.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!running) animate();
            return;
          }

          const rect = entry.boundingClientRect;
          const outOfView = rect.bottom <= 0 || rect.top >= window.innerHeight;
          if (outOfView) {
            cancelAnimationFrame(frame);
            running = false;
            element.textContent = format(0);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [decimals, duration, prefersReducedMotion, target]);

  return (
    <span ref={elementRef} className={className}>
      {prefix}
      {decimals > 0 ? (0).toFixed(decimals) : '0'}
      {suffix}
    </span>
  );
}
