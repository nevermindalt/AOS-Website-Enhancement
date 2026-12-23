import { LogoMarquee } from '../ui/LogoMarquee';
import { Reveal } from '../ui/Reveal';
import { cn } from '../../utils/cn';
import './ClientsSection.scss';

interface ClientsSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  /** Removes the panel background and border (used on the portfolio page). */
  plain?: boolean;
  className?: string;
}

export function ClientsSection({
  eyebrow = 'Ils nous font confiance',
  title = 'Plus de 150 marques et organisations de renommée nous font confiance',
  subtitle = 'Des institutions publiques aux marques internationales, nous construisons des partenariats durables fondés sur la confiance et les résultats.',
  compact = false,
  plain = false,
  className
}: ClientsSectionProps) {
  return (
    <div
      className={cn(
        'dk-brands',
        compact && 'dk-brands--compact',
        className
      )}
    >
      <section
        className={cn('brands', 'clients-section', plain && 'brands--plain')}
        aria-label="Marques partenaires"
      >
        <Reveal className="brands__header">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2>{title}</h2>
          {subtitle && !compact && <p>{subtitle}</p>}
        </Reveal>
        <LogoMarquee />
      </section>
    </div>
  );
}
