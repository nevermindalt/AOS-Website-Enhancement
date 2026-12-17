import { useEffect, useRef } from 'react';
import { processSteps } from '../../data/services';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { SectionHeader } from '../ui/SectionHeader';
import './ProcessSection.scss';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smoothstep = (value: number) => value * value * (3 - 2 * value);

export function ProcessSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useScrollFrame(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const steps = Array.from(grid.querySelectorAll<HTMLElement>('.process-step'));
    steps.forEach((step) => {
      step.style.transform = '';
      step.style.opacity = '';
    });
    if (!steps.length) return;

    const vh = window.innerHeight;
    const start = vh * 0.97;
    const end = vh * 0.48;
    const travel = Math.max(1, start - end);
    const fromY = Math.min(190, vh * 0.25);
    const stagger = 0.17;
    const denom = Math.max(0.1, 1 - (steps.length - 1) * stagger);

    steps.forEach((step, index) => {
      const rect = step.getBoundingClientRect();
      const raw = clamp01((start - rect.top) / travel);
      const progress = clamp01((raw - index * stagger) / denom);
      const eased = smoothstep(progress);
      const y = (1 - eased) * fromY;

      step.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      step.style.opacity = (0.14 + 0.86 * eased).toFixed(3);
    });
  }, !prefersReducedMotion);

  useEffect(() => {
    if (!prefersReducedMotion) return;
    gridRef.current?.querySelectorAll<HTMLElement>('.process-step').forEach((step) => {
      step.style.removeProperty('transform');
      step.style.removeProperty('opacity');
    });
  }, [prefersReducedMotion]);

  return (
    <section className="section section--surface process-section">
      <div className="container">
        <SectionHeader
          align="center"
          eyebrow="Notre méthode"
          title="De l’intuition à l’impact, en trois temps"
          subtitle="Une méthode claire, collaborative et itérative pour transformer une ambition en résultats mesurables."
        />

        <div className="process-grid" ref={gridRef}>
          {processSteps.map((step) => (
            <article className="process-step" key={step.number}>
              <span className="process-step__number">{step.number}</span>
              <div className="process-step__line" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
