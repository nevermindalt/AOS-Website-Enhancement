import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function InteractionController() {
  const { pathname } = useLocation();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cleanups: Array<() => void> = [];

    const magneticNodes = document.querySelectorAll<HTMLElement>('[data-magnetic]');
    magneticNodes.forEach((node) => {
      const handleMove = (event: MouseEvent) => {
        const rect = node.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.22;
        node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      };

      const handleLeave = () => {
        node.style.transform = '';
      };

      node.addEventListener('mousemove', handleMove);
      node.addEventListener('mouseleave', handleLeave);
      cleanups.push(() => {
        node.removeEventListener('mousemove', handleMove);
        node.removeEventListener('mouseleave', handleLeave);
      });
    });

    const tiltNodes = document.querySelectorAll<HTMLElement>('[data-tilt]');
    tiltNodes.forEach((node) => {
      const handleMove = (event: MouseEvent) => {
        const rect = node.getBoundingClientRect();
        const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -7;
        const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
        node.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      };

      const handleLeave = () => {
        node.style.transform = '';
      };

      node.addEventListener('mousemove', handleMove);
      node.addEventListener('mouseleave', handleLeave);
      cleanups.push(() => {
        node.removeEventListener('mousemove', handleMove);
        node.removeEventListener('mouseleave', handleLeave);
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname, prefersReducedMotion]);

  return null;
}
