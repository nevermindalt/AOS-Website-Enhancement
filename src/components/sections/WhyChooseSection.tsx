import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import './WhyChooseSection.scss';

const strengths = [
  {
    icon: 'sparkles' as const,
    title: 'Excellence créative',
    copy: 'Une équipe talentueuse qui transforme les idées en solutions visuelles et conceptuelles capables de captiver et de différencier.'
  },
  {
    icon: 'target' as const,
    title: 'Stratégie sur mesure',
    copy: 'Chaque recommandation part de vos réalités, de vos publics et de vos objectifs business. Rien n’est générique.'
  },
  {
    icon: 'globe' as const,
    title: 'Ancrage africain, standards internationaux',
    copy: 'Une compréhension fine des cultures et des marchés du continent, associée à une rigueur d’exécution internationale.'
  },
  {
    icon: 'layers' as const,
    title: 'Un dispositif 360°',
    copy: 'Conseil, création, digital, événementiel et production réunis pour une expérience de marque parfaitement cohérente.'
  }
];

export function WhyChooseSection() {
  return (
    <section className="section section--surface why-choose-section">
      <div className="container why-choose-grid">
        <Reveal className="why-choose-media">
          <div className="why-choose-media__main parallax-frame">
            <img
              src="/assets/images/2023/12/aos8-min.jpg"
              alt="Équipe AOS Africa en immersion créative"
              loading="lazy"
              data-parallax="0.06"
            />
          </div>
          <div className="why-choose-media__card" data-parallax="-0.06">
            <span className="why-choose-media__value">15+</span>
            <span>années d’expérience<br />sur le continent africain</span>
          </div>
          <div className="why-choose-media__accent" aria-hidden="true">
            <Icon name="award" size={30} />
          </div>
        </Reveal>

        <Reveal className="why-choose-copy" delay={100}>
          <span className="eyebrow">Pourquoi nous choisir</span>
          <h2 className="section-title">
            Nous apportons une attention particulière à vos attentes et à vos réalités.
          </h2>
          <p className="lead-text">
            Choisir AOS Africa, c’est opter pour une combinaison unique d’innovation, de qualité et de
            service personnalisé.
          </p>
          <p className="body-text">
            Nous croyons que la création n’a de valeur que lorsqu’elle sert un objectif clair. C’est
            pourquoi chaque projet commence par l’écoute, se construit sur la stratégie et se mesure
            dans les résultats.
          </p>

          <div className="strength-grid">
            {strengths.map((item) => (
              <div className="strength-item" key={item.title}>
                <span className="strength-item__icon" aria-hidden="true">
                  <Icon name={item.icon} size={20} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </div>
            ))}
          </div>

          <Button to="/agence" variant="primary" icon="arrow-right" cursorLabel="Découvrir">
            En savoir plus sur l’agence
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
