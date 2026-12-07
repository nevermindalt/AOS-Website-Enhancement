import { poles } from '../../data/poles';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import './PolesSection.scss';

export function PolesSection() {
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

        <div className="poles-grid">
          {poles.map((pole, index) => (
            <Reveal key={pole.id} delay={index * 80} className="pole-card-wrap">
              <article
                className="pole-card tilt-card"
                data-tilt
                data-cursor={pole.cursorLabel}
              >
                <div className="pole-card__media">
                  <img src={pole.image} alt={`${pole.name} — ${pole.role}`} loading="lazy" />
                </div>
                <div className="pole-card__overlay" />
                <div className="pole-card__content">
                  <span className="pole-card__tag">{pole.tag}</span>
                  <h3>{pole.name}</h3>
                  <p className="pole-card__role">{pole.role}</p>
                  <p className="pole-card__desc">{pole.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
