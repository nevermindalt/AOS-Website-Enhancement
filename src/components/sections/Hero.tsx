import type { CSSProperties } from 'react';
import { heroImages } from '../../data/site';
import { Button } from '../ui/Button';
import './Hero.scss';

export function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero__media" data-parallax="-0.22">
        <img src={heroImages.home} alt="Univers créatif AOS Africa" className="hero__bg-img" />
      </div>
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__glow hero__glow--one" data-parallax="0.14" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" data-parallax="-0.1" aria-hidden="true" />
      <div className="hero__grid-pattern" data-parallax="0.08" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__badge reveal-hero" style={{ '--delay': '0.05s' } as CSSProperties}>
          <span className="pulse-dot" />
          <span>Une agence locale de calibre international</span>
        </div>

        <h1 className="hero__title">
          <span className="line-wrap">
            <span className="line-reveal" style={{ '--delay': '0.14s' } as CSSProperties}>
              Révolutionner les Expériences
            </span>
          </span>
          <span className="line-wrap">
            <span className="line-reveal" style={{ '--delay': '0.24s' } as CSSProperties}>
              de Marque avec des
            </span>
          </span>
          <span className="line-wrap">
            <span
              className="line-reveal text-accent"
              style={{ '--delay': '0.34s' } as CSSProperties}
            >
              Solutions de Pointe
            </span>
          </span>
        </h1>

        <p className="hero__subtitle reveal-hero" style={{ '--delay': '0.45s' } as CSSProperties}>
          AOS AFRICA est une agence de communication intégrée avant-gardiste, innovante, créative,
          rigoureuse et entièrement à votre service.
        </p>

        <div className="hero__ctas reveal-hero" style={{ '--delay': '0.56s' } as CSSProperties}>
          <Button to="/agence" variant="primary" icon="arrow-right" cursorLabel="Explorer">
            Découvrir l’Agence
          </Button>
          <Button to="/realisations" variant="light" cursorLabel="Portfolio">
            Voir nos Réalisations
          </Button>
        </div>

        <div
          className="hero__highlights reveal-hero"
          style={{ '--delay': '0.68s' } as CSSProperties}
        >
          <div className="hero-highlight-card">
            <span className="hero-highlight-card__num">01</span>
            <div>
              <h2>Engagement Qualitatif</h2>
              <p>
                Des services de la plus haute qualité, de la conception à la réalisation, pour un
                impact qui perdure.
              </p>
            </div>
          </div>
          <div className="hero-highlight-card">
            <span className="hero-highlight-card__num">02</span>
            <div>
              <h2>Solutions Innovantes</h2>
              <p>
                Des solutions avant-gardistes conçues pour dépasser les normes et révéler de nouvelles
                possibilités.
              </p>
            </div>
          </div>
        </div>
      </div>

      <a href="#agence" className="scroll-cue" aria-label="Scroll — aller à la section agence">
        <span className="scroll-cue__mouse">
          <span />
        </span>
        <span className="scroll-cue__text">Scroll</span>
      </a>
    </section>
  );
}
