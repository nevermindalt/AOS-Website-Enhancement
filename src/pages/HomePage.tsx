import { Hero } from '../components/sections/Hero';
import { DisciplineRibbon } from '../components/sections/DisciplineRibbon';
import { AgencySection } from '../components/sections/AgencySection';
import { ImpactBand } from '../components/sections/ImpactBand';
import { PolesSection } from '../components/sections/PolesSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { ProjectRing } from '../components/sections/ProjectRing';
import { TeamAwardsSection } from '../components/sections/TeamAwardsSection';
import { ClientsSection } from '../components/sections/ClientsSection';
import { TestimonialSlider } from '../components/sections/TestimonialSlider';
import { CtaBanner } from '../components/sections/CtaBanner';
import { FaqSection } from '../components/sections/FaqSection';
import { ContactSection } from '../components/sections/ContactSection';
import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  usePageMeta(
    'AOS Africa - Agence Conseil en Communication & Événementiel',
    'AOS Africa (CACE Sarl) est une agence de communication intégrée 360° basée à Abidjan : stratégie, identité visuelle, digital, événementiel et production audiovisuelle.'
  );

  return (
    <>
      <Hero />
      <DisciplineRibbon />
      <AgencySection />
      <ImpactBand />
      <PolesSection />
      <ServicesSection />
      <ProjectRing />
      <TeamAwardsSection />
      <ClientsSection plain className="dk-brands--home" />
      <TestimonialSlider />
      <CtaBanner />
      <FaqSection limit={6} />
      <ContactSection />
    </>
  );
}
