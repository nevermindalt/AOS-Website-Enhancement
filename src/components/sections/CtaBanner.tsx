import { site } from '../../data/site';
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
  eyebrow = 'Ensemble, allons plus loin',
  title = 'Prêt à élever la présence de votre marque ?',
  text = 'Nous sommes prêts à transformer votre vision en une présence de marque exceptionnelle. Profitez de notre offre de consultation gratuite dès aujourd’hui.',
  primaryLabel = 'Commencer un projet',
  primaryTo = '/contact'
}: CtaBannerProps) {
  return (
    <section className="dk-cta cta-banner" aria-label="Prendre contact avec AOS Africa">
      <div className="dk-cta-in in" data-r="up">
        <img src="/test-8/img/cta2.jpg" alt="" loading="lazy" />
        <div className="dk-cta-t">
          <span className="dk-eyebrow eyebrow eyebrow--gold">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="dk-cta__actions">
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
      </div>
    </section>
  );
}
