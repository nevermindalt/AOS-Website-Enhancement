import { heroImages } from '../../data/site';
import { services } from '../../data/services';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import './ServicesSection.scss';

export function ServicesSection() {
  return (
    <section id="metiers" className="section section--surface services-section">
      <div className="container services-layout">
        <Reveal className="services-sticky">
          <span className="eyebrow">Nos Offres Uniques</span>
          <h2 className="section-title">Un point d’entrée, 360° de solutions</h2>
          <p className="body-text">
            Experts stratégiques, nous vous guidons dans l’élaboration de plans de communication
            percutants pour atteindre vos objectifs. Du conseil initial au déploiement terrain et
            digital, nous orchestrons chaque point de contact.
          </p>
          <div className="services-banner parallax-frame">
            <img
              src={heroImages.servicesBanner}
              alt="Parlons Business avec AOS Africa"
              data-parallax="0.06"
              loading="lazy"
            />
          </div>
          <Button to="/services" variant="primary" icon="arrow-right" cursorLabel="Explorer">
            Explorer tous nos services
          </Button>
        </Reveal>

        <div className="services-grid">
          {services.map((service, index) => (
            <Reveal
              as="article"
              className={cn('service-card', service.wide && 'service-card--wide')}
              delay={index * 55}
              key={service.id}
            >
              <span className="service-card__num">{service.number}</span>
              <div className="service-card__icon" aria-hidden="true">
                <Icon name={service.icon} size={24} />
              </div>
              <div className="service-card__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
