import { useState } from 'react';
import { heroImages } from '../../data/site';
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
    id: 'approche',
    label: 'Notre Approche',
    copy:
      'Là où la créativité rencontre la stratégie : une fusion stratégique et créative percutante, centrée consommateur/client/utilisateur, couvrant média, hors-média et terrain.'
  }
];

export function AgencySection() {
  const [activePillar, setActivePillar] = useState('vision');
  const active = pillars.find((pillar) => pillar.id === activePillar) ?? pillars[0];

  return (
    <section id="agence" className="section section--light agency-section">
      <div className="container agency-grid">
        <Reveal className="agency-visuals">
          <div className="agency-photo-main parallax-frame">
            <img
              src={heroImages.agencyMain}
              alt="Collaboration stratégique chez AOS Africa"
              data-parallax="0.08"
              loading="lazy"
            />
          </div>
          <div className="agency-photo-secondary parallax-frame" data-parallax="-0.09">
            <img src={heroImages.agencySecondary} alt="Studio créatif AOS Africa" loading="lazy" />
          </div>
          <div className="agency-quote-badge" data-parallax="-0.05">
            <div className="agency-quote-badge__icon" aria-hidden="true">
              <Icon name="sparkles" size={22} />
            </div>
            <strong>Le client est roi… mais l’agence est conseil</strong>
            <p>
              Notre vrai métier, c’est de trouver les idées qui apportent des solutions concrètes à
              nos clients.
            </p>
          </div>
        </Reveal>

        <Reveal className="agency-copy" delay={100}>
          <span className="eyebrow">À Propos — Donner du pouvoir aux marques</span>
          <h2 className="section-title">
            Faire le lien entre les clients du monde entier et une expertise fiable.
          </h2>
          <p className="lead-text">
            Nous maîtrisons tous les supports de communication et répondons à l’ensemble des
            problématiques : notoriété, fidélisation, acquisition, trade marketing et communautés.
          </p>
          <p className="body-text">
            La force d’AOS Africa réside dans sa capacité à créer un contact inédit et une mise en
            scène créative dans un territoire d’expression pertinent : lieux de vie, d’achat, de
            consommation, de loisirs et de travail.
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
                  Des solutions visuelles et conceptuelles qui captivent, inspirent et différencient
                  durablement.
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
                  Chaque projet est piloté avec un dévouement inébranlable pour dépasser vos attentes.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
