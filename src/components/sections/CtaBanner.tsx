import { heroImages, site } from '../../data/site';
import { Button } from '../ui/Button';
import './CtaBanner.scss';

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export function CtaBanner({
  eyebrow = 'Consultation gratuite',
  title = 'Prêt à élever la présence de votre marque ?',
  text = 'Nous sommes prêts à transformer votre vision en une présence de marque exceptionnelle. Profitez de notre offre de consultation gratuite dès aujourd’hui.',
  primaryLabel = 'Démarrer un projet',
  primaryTo = '/contact'
}: CtaBannerProps) {
  return (
    <section className="cta-banner" aria-label="Prendre contact avec AOS Africa">
      <div className="cta-banner__bg" data-parallax="-0.14">
        <img src={heroImages.cta} alt="" loading="lazy" />
      </div>
      <div className="cta-banner__overlay" aria-hidden="true" />
      <div className="container cta-banner__inner">
        <span className="eyebrow eyebrow--gold">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="cta-banner__actions">
          <Button to={primaryTo} variant="gold" icon="arrow-right" cursorLabel="Parlons">
            {primaryLabel}
          </Button>
          <Button
            href={site.phoneHrefs[1]}
            variant="light"
            icon="phone"
            iconPosition="left"
            cursorLabel="Appeler"
          >
            {site.phones[1]}
          </Button>
        </div>
      </div>
    </section>
  );
}
