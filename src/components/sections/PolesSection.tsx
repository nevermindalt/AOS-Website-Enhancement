import { useEffect, useRef } from 'react';
import { poles } from '../../data/poles';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { SectionHeader } from '../ui/SectionHeader';
import './PolesSection.scss';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function PolesSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useScrollFrame(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const wraps = Array.from(grid.querySelectorAll<HTMLElement>('.pole-card-wrap'));
    if (!wraps.length) return;

    const vh = window.innerHeight;
    const start = vh * 0.97;
    const end = vh * 0.52;
    const travel = Math.max(1, start - end);
    const stagger = 0.13;
    const denom = Math.max(0.1, 1 - (wraps.length - 1) * stagger);
    const fromX = Math.min(360, window.innerWidth * 0.34);

    wraps.forEach((wrap, index) => {
      const rect = wrap.getBoundingClientRect();
      const raw = clamp01((start - rect.top) / travel);
      const progress = clamp01((raw - index * stagger) / denom);
      const eased = progress * progress * (3 - 2 * progress);
      const x = -(1 - eased) * fromX;

      wrap.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      wrap.style.opacity = '';
    });
  }, !prefersReducedMotion);

  useEffect(() => {
    if (!prefersReducedMotion) return;
    gridRef.current?.querySelectorAll<HTMLElement>('.pole-card-wrap').forEach((wrap) => {
      wrap.style.removeProperty('transform');
      wrap.style.removeProperty('opacity');
    });
  }, [prefersReducedMotion]);

  return (
    <section id="poles" className="section section--espresso poles-section">
      <div className="container">
        <SectionHeader
          align="center"
          light
          eyebrow="Nos Pôles Spécialisés"
          title="Harmonie Créative, Excellence Opérationnelle"
          subtitle="Explorez nos quatre pôles spécialisés, chacun une pièce maîtresse de notre engagement envers l’innovation, la créativité et la réalisation d’expériences d’exception."
        />

        <div className="poles-grid" ref={gridRef}>
          {poles.map((pole) => (
            <div className="pole-card-wrap" key={pole.id}>
              <article
                className="pole-card"
                data-cursor={pole.cursorLabel}
              >
                <div className="pole-card__media">
                  <img src={pole.image} alt={`${pole.name} - ${pole.role}`} loading="lazy" />
                </div>
                <div className="pole-card__overlay" />
                <div className="pole-card__content">
                  <h3>{pole.name}</h3>
                  <p className="pole-card__role">{pole.role}</p>
                  <p className="pole-card__desc">{pole.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
