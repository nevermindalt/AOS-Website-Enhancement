import { LogoMarquee } from '../ui/LogoMarquee';
import { SectionHeader } from '../ui/SectionHeader';
import './ClientsSection.scss';

interface ClientsSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export function ClientsSection({
  eyebrow = 'Ils nous font confiance',
  title = 'Plus de 150 marques et organisations de renommée',
  subtitle = 'Des institutions publiques aux marques internationales, nous construisons des partenariats durables fondés sur la confiance et les résultats.',
  compact = false
}: ClientsSectionProps) {
  return (
    <section className={compact ? 'clients-section clients-section--compact' : 'clients-section'}>
      <div className="container">
        <SectionHeader align="center" eyebrow={eyebrow} title={title} subtitle={subtitle} />
      </div>
      <LogoMarquee />
    </section>
  );
}
