import { PageHero } from '../components/layout/PageHero';
import { ProcessSection } from '../components/sections/ProcessSection';
import { FaqSection } from '../components/sections/FaqSection';
import { CtaBanner } from '../components/sections/CtaBanner';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { heroImages } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { ServicesOrbit } from '../components/sections/ServicesOrbit';
import { Icon } from '../components/ui/Icon';
import type { IconName } from '../types';
import './ServicesPage.scss';

const serviceStats: Array<{ value: string; label: string; icon: IconName }> = [
  { value: '09', label: 'expertises complémentaires', icon: 'layers' },
  { value: '360°', label: 'de la stratégie au terrain', icon: 'target' },
  { value: '15+', label: 'années d’expérience', icon: 'clock' },
  { value: '700+', label: 'projets réalisés', icon: 'award' }
];

export default function ServicesPage() {
  usePageMeta(
    'Métiers & Services',
    'Conseil, identité visuelle, multimédia, relation média, digital, événementiel, coaching et production audiovisuelle : découvrez les expertises 360° d’AOS Africa.'
  );

  return (
    <>
      <PageHero
        eyebrow="Nos métiers"
        title="Un mix d’expertises 360°."
        subtitle="Notre vrai métier : trouver les idées qui apportent des solutions. Nous maîtrisons tous les supports de communication pour couvrir l’ensemble des problématiques média, hors-média et terrain."
        image={heroImages.agencySecondary}
        breadcrumb="Métiers"
        actions={
          <>
            <Button to="/contact" variant="gold" icon="arrow-right" cursorLabel="Parlons">
              Démarrer un projet
            </Button>
            <Button to="/realisations" variant="light" cursorLabel="Preuves">
              Voir nos réalisations
            </Button>
          </>
        }
      />

      <section className="section section--light services-page-intro">
        <div className="container services-page-intro__grid">
          <Reveal>
            <span className="eyebrow">Nos solutions</span>
            <h2 className="section-title">
              Une fusion stratégique et créative, centrée sur vos publics.
            </h2>
            <p className="lead-text">
              Nous répondons à l’ensemble des problématiques : notoriété, fidélisation, acquisition,
              trade marketing et communautés.
            </p>
            <p className="body-text">
              La force de l’agence réside dans sa capacité à créer un contact inédit et une mise en
              scène créative dans un territoire d’expression pertinent : lieux de vie, d’achat, de
              consommation, de loisirs et de travail.
            </p>
            <Button to="/agence" variant="ghost" icon="arrow-right" cursorLabel="Agence">
              Découvrir notre approche
            </Button>
          </Reveal>

          <Reveal className="services-page-stats" delay={100}>
            {serviceStats.map((stat) => (
              <div className="services-page-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span className="services-page-stat__label">
                  <Icon name={stat.icon} size={16} />
                  {stat.label}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--surface services-page-list">
        <div className="container">
          <SectionHeader
            eyebrow="Nos offres uniques"
            title="Un point d’entrée, neuf expertises."
            subtitle="Chaque expertise peut être mobilisée seule ou combinée dans un dispositif intégré, selon vos objectifs et votre maturité."
          />

          <ServicesOrbit />
        </div>
      </section>

      <ProcessSection />
      <FaqSection limit={5} />
      <CtaBanner
        eyebrow="Votre besoin est spécifique ?"
        title="Construisons le dispositif qui vous ressemble."
        text="Nous partons de vos objectifs, de vos contraintes et de votre calendrier pour recommander le bon mix d’expertises."
        primaryLabel="Demander une consultation"
      />
    </>
  );
}
