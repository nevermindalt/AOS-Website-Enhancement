import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../../data/services';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { Icon } from '../ui/Icon';
import './ServicesOrbit.scss';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeInOut = (value: number) => value * value * (3 - 2 * value);

export function ServicesOrbit() {
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const count = services.length;

  useScrollFrame(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.services-orbit__card'));
    if (!cards.length) return;

    cards.forEach((card) => {
      card.style.transform = '';
      card.style.opacity = '';
    });

    const vh = window.innerHeight;
    const gridRect = grid.getBoundingClientRect();
    const start = vh * 0.97;
    const end = vh * 0.42;
    const progress = clamp01((start - gridRect.top) / Math.max(1, start - end));
    const gridCx = gridRect.left + gridRect.width / 2;
    const gridCy = gridRect.top + gridRect.height / 2;

    const centers = cards.map((card) => {
      const rect = card.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    });

    const stagger = 0.03;
    const denom = Math.max(0.2, 1 - (cards.length - 1) * stagger);

    cards.forEach((card, index) => {
      const itemProgress = clamp01((progress - index * stagger) / denom);
      const eased = easeInOut(itemProgress);

      // Dispersed stack state: spread around the grid centre in a loose fan
      // so cards do not all sit directly behind a single card.
      const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
      const spread = 0.55 + (index % 3) * 0.2;
      const fanX = Math.cos(angle) * 185 * spread + (index % 2 === 0 ? -16 : 16);
      const fanY = Math.sin(angle) * 86 * spread + ((index % 3) - 1) * 10;

      const stackX = gridCx + fanX;
      const stackY = gridCy + fanY;

      const x = (stackX - centers[index].x) * (1 - eased);
      const y = (stackY - centers[index].y) * (1 - eased);
      const rotation = (index % 2 === 0 ? -1 : 1) * (4 + ((index * 3) % 7)) * (1 - eased);
      const scale = 0.88 + 0.12 * eased;

      card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotation.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = (0.3 + 0.7 * eased).toFixed(3);
    });
  }, !prefersReducedMotion);

  useEffect(() => {
    if (!prefersReducedMotion) return;
    gridRef.current?.querySelectorAll<HTMLElement>('.services-orbit__card').forEach((card) => {
      card.style.removeProperty('transform');
      card.style.removeProperty('opacity');
    });
  }, [prefersReducedMotion]);

  return (
    <div className="services-orbit" ref={gridRef} aria-label="Expertises AOS Africa">
      {services.map((service) => (
        <Link
          className="services-orbit__card"
          to="/contact"
          key={service.id}
        >
          <span className="services-orbit__number">{service.number}</span>
          <div className="services-orbit__head">
            <span className="services-orbit__icon"><Icon name={service.icon} size={22} /></span>
            <h3>{service.title}</h3>
          </div>
          <p>{service.description}</p>
          <span className="services-orbit__arrow"><Icon name="arrow-up-right" size={18} /></span>
        </Link>
      ))}
    </div>
  );
}
