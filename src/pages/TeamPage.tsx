import { PageHero } from '../components/layout/PageHero';
import { TeamAwardsSection } from '../components/sections/TeamAwardsSection';
import { CtaBanner } from '../components/sections/CtaBanner';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';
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

export default function TeamPage() {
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

          <div className="team-values__grid">
            {values.map((value, index) => (
              <Reveal className="team-value-card" delay={index * 70} key={value.title}>
                <span className="team-value-card__icon" aria-hidden="true">
                  <Icon name={value.icon} size={22} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.copy}</p>
              </Reveal>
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
