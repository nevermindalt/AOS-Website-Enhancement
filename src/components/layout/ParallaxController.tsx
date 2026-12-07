import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function ParallaxController() {
  const { pathname } = useLocation();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let nodes: HTMLElement[] = [];
    let ticking = false;

    const update = () => {
      const viewportHeight = window.innerHeight;

      nodes.forEach((node) => {
        const speed = Number.parseFloat(node.dataset.parallax ?? '0') || 0;
        const rect = node.getBoundingClientRect();

        if (rect.bottom < -240 || rect.top > viewportHeight + 240) return;

        const centerOffset = rect.top + rect.height / 2 - viewportHeight / 2;
        const translateY = centerOffset * speed;
        const isFramedImage = node.tagName === 'IMG' && Boolean(node.closest('.parallax-frame'));

        node.style.transform = isFramedImage
          ? `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(1.12)`
          : `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      });

      ticking = false;
    };

    const requestUpdate = () => {
      if (ticking) return;
      window.requestAnimationFrame(update);
      ticking = true;
    };

    const refreshNodes = () => {
      nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
      requestUpdate();
    };

    const frame = window.requestAnimationFrame(refreshNodes);

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', refreshNodes);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', refreshNodes);
    };
  }, [pathname, prefersReducedMotion]);

  return null;
}
