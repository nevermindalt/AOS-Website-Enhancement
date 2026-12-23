import { PageHero } from '../components/layout/PageHero';
import { AgencySection } from '../components/sections/AgencySection';
import { WhyChooseSection } from '../components/sections/WhyChooseSection';
import { CtaBanner } from '../components/sections/CtaBanner';
import { Button } from '../components/ui/Button';
import { heroImages } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

export default function AboutPage() {
  usePageMeta(
    'L’Agence',
    'Découvrez AOS Africa, agence de communication intégrée 360° basée à Abidjan : vision, valeurs et approche pour révéler le potentiel des marques africaines.'
  );

  return (
    <>
      <PageHero
        title="Une agence africaine de calibre international."
        subtitle="Depuis Abidjan, nous faisons dialoguer stratégie, créativité, digital et événementiel pour révéler le potentiel des marques sur tout le continent."
        image={heroImages.agencyMain}
        actions={
          <>
            <Button to="/contact" variant="gold" icon="arrow-right" cursorLabel="Parlons">
              Rencontrer l’agence
            </Button>
            <Button to="/realisations" variant="light" cursorLabel="Portfolio">
              Voir nos réalisations
            </Button>
          </>
        }
      />

      <AgencySection />
      <WhyChooseSection />
      <CtaBanner
        eyebrow="Travaillons ensemble"
        title="Une ambition à révéler ? Nous sommes faits pour nous rencontrer."
        text="Que vous construisiez une marque, une institution ou une campagne de grande envergure, nos équipes vous accompagnent de la stratégie à l’exécution."
        primaryLabel="Prendre contact"
      />
    </>
  );
}
