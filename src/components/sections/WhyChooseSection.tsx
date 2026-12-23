import { useEffect, useRef } from 'react';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { applyStairReveal } from '../../utils/stairReveal';
import './WhyChooseSection.scss';

const strengths = [
  {
    icon: 'award' as const,
    title: 'Excellence Créative',
    copy: 'Notre équipe talentueuse excelle dans la création de solutions visuelles et conceptuelles qui captivent, inspirent et différencient nos clients sur le marché.'
  },
  {
    icon: 'star' as const,
    title: 'Engagement envers l’Excellence',
    copy: 'L’excellence est notre norme. Chaque projet est traité avec un dévouement inébranlable pour des résultats qui dépassent les attentes.'
  }
];

export function WhyChooseSection() {
  const whyGridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useScrollFrame(() => {
    const grid = whyGridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.strength-item'));
    if (!cards.length) return;

    applyStairReveal(grid, cards, { startRatio: 0.95, endRatio: 0.58 });
  }, !prefersReducedMotion);

  useEffect(() => {
    if (!prefersReducedMotion) return;
    whyGridRef.current?.querySelectorAll<HTMLElement>('.strength-item').forEach((card) => {
      card.style.removeProperty('transform');
      card.style.removeProperty('opacity');
    });
  }, [prefersReducedMotion]);

  return (
    <section className="section why-choose-section">
      <div className="container">
        <div className="xsplit rev">
          <Reveal>
            <figure className="rimg tall">
              <img
                src="/test-8/img/collaboratrice.jpg"
                alt="Collaboratrice souriante chez AOS Africa"
                loading="lazy"
              />
            </figure>
          </Reveal>

          <Reveal className="why-choose-copy" delay={100}>
            <div className="sh">
              <span className="eyebrow">Pourquoi nous choisir</span>
              <h2 className="section-title">
                Une attention toute particulière à vos <em>attentes et vos réalités</em>
              </h2>
              <p className="lead-text">
                Choisir AOS Africa signifie opter pour une expérience exceptionnelle, une combinaison
                unique d’innovation, de qualité et de service personnalisé.
              </p>
            </div>

            <div className="why2" ref={whyGridRef}>
              {strengths.map((item) => (
                <div className="glass strength-item" key={item.title}>
                  <span className="strength-item__icon" aria-hidden="true">
                    <Icon name={item.icon} size={22} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="why-choose-copy__cta">
              <Button to="/contact" variant="primary" icon="arrow-right" cursorLabel="Découvrir">
                Parler de votre projet
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
