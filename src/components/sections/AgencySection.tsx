import { useState } from 'react';
import { Reveal } from '../ui/Reveal';
import { Icon } from '../ui/Icon';
import { cn } from '../../utils/cn';
import './AgencySection.scss';

const pillars = [
  {
    id: 'vision',
    label: 'Notre Vision',
    copy:
      'Être l’agence marketing de choix quand il s’agit de réussir en Afrique. Une agence dynamique et audacieuse avec les clients les plus loyaux, les plus satisfaits et les plus rentables sur le continent.'
  },
  {
    id: 'mission',
    label: 'Notre Mission',
    copy:
      'Révéler le potentiel de l’Afrique en mettant notre créativité et notre audace au service de la croissance de nos clients, avec une rigueur d’exécution internationale.'
  },
  {
    id: 'devise',
    label: 'Notre Devise',
    copy:
      'Unleashing Africa’s Potential — là où la créativité rencontre la stratégie, centrée sur vos publics, couvrant média, hors-média et terrain.'
  }
];

export function AgencySection() {
  const [activePillar, setActivePillar] = useState('vision');
  const active = pillars.find((pillar) => pillar.id === activePillar) ?? pillars[0];

  return (
    <section id="agence" className="section agency-section">
      <div className="container">
        <div className="xsplit agency-xsplit">
          <Reveal className="agency-copy">
            <div className="sh">
              <span className="eyebrow">Nos Valeurs — Donner du pouvoir aux marques</span>
              <h2 className="section-title">
                L’Engagement d’Excellence chez <em>AOS Africa</em>
              </h2>
            </div>

            <p className="lead-text">
              Notre valeur repose sur notre engagement à offrir l’excellence dans chaque aspect de
              notre travail, grâce à des solutions innovantes, des approches personnalisées et une
              recherche incessante de la qualité.
            </p>
            <p className="body-text">
              Nous maîtrisons tous les supports de communication pour créer un contact inédit et une
              mise en scène créative dans chaque territoire d’expression pertinent.
            </p>

            <div className="pillar-tabs" role="tablist" aria-label="Valeurs d’AOS Africa">
              {pillars.map((pillar) => (
                <button
                  key={pillar.id}
                  className={cn('pillar-tab', activePillar === pillar.id && 'active')}
                  role="tab"
                  type="button"
                  aria-selected={activePillar === pillar.id}
                  onClick={() => setActivePillar(pillar.id)}
                >
                  {pillar.label}
                </button>
              ))}
            </div>
            <div className="pillar-panels">
              <div className="pillar-panel active" key={active.id}>
                <p>{active.copy}</p>
              </div>
            </div>

            <div className="why-cards">
              <div className="why-card">
                <div className="why-card__icon" aria-hidden="true">
                  <Icon name="star" size={20} />
                </div>
                <div>
                  <h3>Excellence Créative</h3>
                  <p>
                    Des solutions visuelles et conceptuelles qui captivent, inspirent et
                    différencient durablement.
                  </p>
                </div>
              </div>
              <div className="why-card">
                <div className="why-card__icon" aria-hidden="true">
                  <Icon name="check" size={20} />
                </div>
                <div>
                  <h3>Engagement &amp; Rigueur</h3>
                  <p>
                    Chaque projet est piloté avec un dévouement inébranlable pour dépasser vos
                    attentes.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <figure className="rimg">
              <img
                src="/test-8/img/equipe.jpg"
                alt="Équipe AOS Africa au travail"
                loading="lazy"
              />
              <figcaption>
                <h3>Là où la Créativité Rencontre la Stratégie</h3>
                <p>
                  Chez AOS Africa, nous avons créé un espace où la créativité se fond harmonieusement
                  avec la stratégie.
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
