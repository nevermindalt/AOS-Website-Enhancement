import { useEffect, useRef } from 'react';
import { PageHero } from '../components/layout/PageHero';
import { TeamAwardsSection } from '../components/sections/TeamAwardsSection';
import { CtaBanner } from '../components/sections/CtaBanner';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useScrollFrame } from '../hooks/useScrollFrame';
import './TeamPage.scss';

const values = [
  {
    icon: 'sparkles' as const,
    title: 'Excellence',
    copy: 'L’excellence est notre norme. Chaque projet est traité avec un dévouement inébranlable pour dépasser les attentes.'
  },
  {
    icon: 'lightbulb' as const,
    title: 'Créativité',
    copy: 'Nous embrassons la créativité comme une force illimitée capable de transformer des idées en réalités extraordinaires.'
  },
  {
    icon: 'shield' as const,
    title: 'Engagement',
    copy: 'Nous construisons des relations durables fondées sur la transparence, l’écoute et le respect de nos engagements.'
  }
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smoothstep = (value: number) => value * value * (3 - 2 * value);

export default function TeamPage() {
  const valuesGridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useScrollFrame(() => {
    const grid = valuesGridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.team-value-card'));
    cards.forEach((card) => {
      card.style.transform = '';
      card.style.opacity = '';
    });
    if (!cards.length) return;

    const vh = window.innerHeight;
    const start = vh * 0.97;
    const end = vh * 0.5;
    const travel = Math.max(1, start - end);
    const fromY = Math.min(190, vh * 0.25);
    const stagger = 0.16;
    const denom = Math.max(0.1, 1 - (cards.length - 1) * stagger);

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const raw = clamp01((start - rect.top) / travel);
      const progress = clamp01((raw - index * stagger) / denom);
      const eased = smoothstep(progress);
      const y = (1 - eased) * fromY;

      card.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      card.style.opacity = (0.14 + 0.86 * eased).toFixed(3);
    });
  }, !prefersReducedMotion);

  useEffect(() => {
    if (!prefersReducedMotion) return;
    valuesGridRef.current?.querySelectorAll<HTMLElement>('.team-value-card').forEach((card) => {
      card.style.removeProperty('transform');
      card.style.removeProperty('opacity');
    });
  }, [prefersReducedMotion]);

  usePageMeta(
    'Équipe & Distinctions',
    'Rencontrez les dirigeants d’AOS Africa et découvrez les valeurs qui guident notre agence de communication intégrée à Abidjan.'
  );

  return (
    <>
      <PageHero
        eyebrow="Notre équipe"
        title="Des talents complémentaires, une même exigence."
        subtitle="Vision stratégique, maîtrise financière, direction de clientèle et audace créative : notre équipe dirigeante fait dialoguer les expertises pour servir vos ambitions."
        image="/assets/images/2023/12/aos8-min.jpg"
        breadcrumb="Équipe"
        actions={
          <Button to="/contact" variant="gold" icon="arrow-right" cursorLabel="Candidature">
            Rejoindre l’équipe
          </Button>
        }
      />

      <section className="section team-page-intro">
        <div className="container team-page-intro__grid">
          <Reveal>
            <span className="eyebrow">Une équipe, deux silex</span>
            <h2 className="section-title">« Il faut deux silex pour faire du feu. »</h2>
            <p className="lead-text">
              Une équipe dirigeante complémentaire qui allie vision stratégique, maîtrise financière
              et audace créative.
            </p>
            <p className="body-text">
              Autour de cette direction, plus de 75 experts et talents accompagnent nos clients sur
              l’ensemble du continent. Stratèges, créatifs, développeurs, producteurs, chefs de projet
              et équipes terrain travaillent dans une même logique : faire avancer la marque.
            </p>
          </Reveal>

          <Reveal className="team-page-quote" delay={100}>
            <span className="team-page-quote__mark" aria-hidden="true">
              <Icon name="quote" size={36} />
            </span>
            <p>
              Nous avons créé un espace où la créativité se fond harmonieusement avec la stratégie.
              Plus qu’une accroche, cela résume l’essence de notre approche.
            </p>
            <span className="team-page-quote__signature">AOS Africa — Notre ADN</span>
          </Reveal>
        </div>
      </section>

      <TeamAwardsSection showAwards={false} />

      <section className="section section--surface team-values">
        <div className="container">
          <div className="team-values__header">
            <span className="eyebrow">Nos valeurs</span>
            <h2 className="section-title">L’engagement d’excellence chez AOS Africa</h2>
            <p className="section-subtitle">
              Notre valeur repose sur notre engagement à offrir l’excellence dans chaque aspect de
              notre travail, avec des solutions innovantes et des approches personnalisées.
            </p>
          </div>

          <div className="team-values__grid" ref={valuesGridRef}>
            {values.map((value) => (
              <article className="team-value-card" key={value.title}>
                <div className="team-value-card__head">
                  <span className="team-value-card__icon" aria-hidden="true">
                    <Icon name={value.icon} size={20} />
                  </span>
                  <h3>{value.title}</h3>
                </div>
                <p>{value.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Rejoignez-nous"
        title="Vous souhaitez rejoindre notre équipe ?"
        text="Vous êtes passionné par l’innovation et la créativité ? Vous recherchez un environnement dynamique où vos idées sont valorisées et votre potentiel pleinement réalisé ? Parlons-en."
        primaryLabel="Envoyer une candidature"
      />
    </>
  );
}
