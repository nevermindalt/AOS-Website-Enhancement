import { useEffect, useRef } from 'react';
import { heroImages } from '../../data/site';
import { services } from '../../data/services';
import { cn } from '../../utils/cn';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import './ServicesSection.scss';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function ServicesSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useScrollFrame(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll<HTMLElement>('.service-card');
    const isDesktop = window.matchMedia('(min-width: 900px)').matches;

    if (!isDesktop) {
      const vh = window.innerHeight;
      const start = vh * 0.96;
      const end = vh * 0.52;
      const travel = Math.max(1, start - end);
      const fromX = Math.min(140, window.innerWidth * 0.24);

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const progress = clamp01((start - rect.top) / travel);
        const eased = progress * progress * (3 - 2 * progress);
        const direction = index % 2 === 0 ? -1 : 1;
        const x = direction * (1 - eased) * fromX;

        card.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
        card.style.opacity = (0.14 + 0.86 * eased).toFixed(3);
      });
      return;
    }

    const vh = window.innerHeight;
    const start = vh * 0.96;
    const end = vh * 0.52;
    const travel = Math.max(1, start - end);
    const fromX = Math.min(240, window.innerWidth * 0.2);
    const stagger = 0.16;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const raw = clamp01((start - rect.top) / travel);
      // Two cards per row enter left→right with a time gap between them;
      // later rows follow naturally as each row reaches the viewport band.
      const col = index % 2;
      const progress = clamp01((raw - col * stagger) / (1 - stagger));
      const eased = progress * progress * (3 - 2 * progress);
      const x = (1 - eased) * fromX;

      card.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      card.style.opacity = (0.14 + 0.86 * eased).toFixed(3);
    });
  }, !prefersReducedMotion);

  useEffect(() => {
    if (!prefersReducedMotion) return;
    gridRef.current?.querySelectorAll<HTMLElement>('.service-card').forEach((card) => {
      card.style.removeProperty('transform');
      card.style.removeProperty('opacity');
    });
  }, [prefersReducedMotion]);

  return (
    <section id="metiers" className="section section--surface services-section">
      <div className="container services-layout">
        <Reveal className="services-sticky">
          <span className="eyebrow">Nos Offres Uniques</span>
          <h2 className="section-title">Un point d’entrée, 360° de solutions</h2>
          <p className="body-text">
            Experts stratégiques, nous vous guidons dans l’élaboration de plans de communication
            percutants pour atteindre vos objectifs. Du conseil initial au déploiement terrain et
            digital, nous orchestrons chaque point de contact.
          </p>
          <div className="services-banner parallax-frame">
            <img
              src={heroImages.servicesBanner}
              alt="Parlons Business avec AOS Africa"
              data-parallax="0.06"
              loading="lazy"
            />
          </div>
          <Button to="/services" variant="primary" icon="arrow-right" cursorLabel="Explorer">
            Explorer tous nos services
          </Button>
        </Reveal>

        <div className="services-grid" ref={gridRef}>
          {services.map((service) => (
            <article
              className={cn('service-card', service.wide && 'service-card--wide')}
              key={service.id}
            >
              <span className="service-card__num">{service.number}</span>
              <div className="service-card__icon" aria-hidden="true">
                <Icon name={service.icon} size={24} />
              </div>
              <div className="service-card__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
