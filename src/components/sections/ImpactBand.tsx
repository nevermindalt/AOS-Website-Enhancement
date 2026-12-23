import type { IconName } from '../../types';
import { heroImages } from '../../data/site';
import { Button } from '../ui/Button';
import { Counter } from '../ui/Counter';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import './ImpactBand.scss';

const kpis: Array<{
  target: number;
  label: string;
  prefix?: string;
  decimals?: number;
  suffix?: string;
  icon: IconName;
}> = [
  { target: 700, label: 'Projets Réalisés', prefix: '+', icon: 'layers' },
  { target: 150, label: 'Clients Heureux', prefix: '+', icon: 'users' },
  { target: 75, label: 'Experts & Talents', prefix: '+', icon: 'award' },
  { target: 4.9, label: 'Évaluations Clients', decimals: 1, suffix: '/5', icon: 'star' }
];

export function ImpactBand() {
  return (
    <section className="impact-band" aria-label="Chiffres clés AOS Africa">
      <div className="impact-band__bg" data-parallax="-0.18">
        <img src={heroImages.impact} alt="" loading="lazy" />
      </div>
      <div className="impact-band__overlay" aria-hidden="true" />

      <div className="container impact-band__inner">
        <Reveal className="impact-band__intro">
          <span className="eyebrow eyebrow--gold">AOS AFRICA - Source d’idées originales</span>
          <h2>Des expériences cross-média exceptionnelles et impactantes</h2>
          <p>
            Notre équipe met à votre service son expérience et ses idées novatrices pour faire vivre
            votre marque sur tout le continent.
          </p>
          <Button to="/contact" variant="gold" icon="arrow-right" cursorLabel="Démarrer">
            Commencez Aujourd’hui
          </Button>
        </Reveal>

        <Reveal className="kpi-grid" delay={120}>
          {kpis.map((kpi) => (
            <div className="kpi-card" key={kpi.label}>
              <div className="kpi-card__value">
                {kpi.prefix && <span className="kpi-prefix">{kpi.prefix}</span>}
                <Counter target={kpi.target} decimals={kpi.decimals ?? 0} />
                {kpi.suffix && <span className="kpi-suffix">{kpi.suffix}</span>}
              </div>
              <div className="kpi-card__label">
                <span className="kpi-card__icon" aria-hidden="true">
                  <Icon name={kpi.icon} size={16} />
                </span>
                {kpi.label}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
