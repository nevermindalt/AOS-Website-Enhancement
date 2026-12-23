import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../../data/services';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { applyStairReveal } from '../../utils/stairReveal';
import { Icon } from '../ui/Icon';
import './ServicesOrbit.scss';

export function ServicesOrbit() {
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useScrollFrame(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.services-orbit__card'));
    if (!cards.length) return;

    // Each line rises from below as it reaches the viewport, in serpentine
    // order, and reverses when scrolling back up.
    applyStairReveal(grid, cards, { startRatio: 0.96, endRatio: 0.55 });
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
