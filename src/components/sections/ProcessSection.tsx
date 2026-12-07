import { processSteps } from '../../data/services';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import './ProcessSection.scss';

export function ProcessSection() {
  return (
    <section className="section section--surface process-section">
      <div className="container">
        <SectionHeader
          align="center"
          eyebrow="Notre méthode"
          title="De l’intuition à l’impact, en trois temps"
          subtitle="Une méthode claire, collaborative et itérative pour transformer une ambition en résultats mesurables."
        />

        <div className="process-grid">
          {processSteps.map((step, index) => (
            <Reveal className="process-step" delay={index * 90} key={step.number}>
              <span className="process-step__number">{step.number}</span>
              <div className="process-step__line" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
