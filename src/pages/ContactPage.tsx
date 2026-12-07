import { PageHero } from '../components/layout/PageHero';
import { ContactSection } from '../components/sections/ContactSection';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { heroImages, site } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import './ContactPage.scss';

export default function ContactPage() {
  usePageMeta(
    'Contact',
    'Contactez AOS Africa à Abidjan : téléphone, email, adresse et formulaire pour discuter de votre projet de communication, de branding ou d’événementiel.'
  );

  const mapUrl =
    'https://www.google.com/maps/search/?api=1&query=Villa+AOS+276+Rue+les+Cassolettes+Cocody+Abidjan';

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Nous sommes là pour vous."
        subtitle="Une question, un projet, une ambition ? Notre équipe vous répond et vous accompagne dans la construction de votre prochaine étape."
        image={heroImages.agencyMain}
        breadcrumb="Contact"
        actions={
          <Button href={site.phoneHrefs[1]} variant="gold" icon="phone" iconPosition="left">
            {site.phones[1]}
          </Button>
        }
      />

      <ContactSection variant="page" />

      <section className="section section--surface contact-location">
        <div className="container contact-location__grid">
          <Reveal className="contact-location__copy">
            <span className="eyebrow">Nous trouver</span>
            <h2 className="section-title">Villa AOS, au cœur de Cocody.</h2>
            <p className="body-text">
              Notre siège est situé à Abidjan, dans le quartier de Cocody. Nous recevons sur
              rendez-vous afin de vous consacrer toute l’attention nécessaire.
            </p>

            <div className="contact-location__details">
              <div>
                <Icon name="map-pin" size={18} />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.line3}
                </span>
              </div>
              <div>
                <Icon name="clock" size={18} />
                <span>{site.hours}</span>
              </div>
              <div>
                <Icon name="globe" size={18} />
                <span>
                  Abidjan · Ouagadougou · Douala
                  <br />
                  Interventions dans toute l’Afrique
                </span>
              </div>
            </div>

            <Button href={mapUrl} external variant="ghost" icon="external-link" cursorLabel="Carte">
              Ouvrir dans Google Maps
            </Button>
          </Reveal>

          <Reveal className="contact-map" delay={100}>
            <div className="contact-map__grid" aria-hidden="true" />
            <div className="contact-map__pin" aria-hidden="true">
              <span className="contact-map__pulse" />
              <Icon name="map-pin" size={28} />
            </div>
            <div className="contact-map__card">
              <strong>AOS Africa — Siège</strong>
              <span>276 Rue les Cassolettes, Cocody</span>
              <small>Abidjan, Côte d’Ivoire</small>
            </div>
            <span className="contact-map__label contact-map__label--north">Cocody</span>
            <span className="contact-map__label contact-map__label--south">Lagune Ébrié</span>
          </Reveal>
        </div>
      </section>
    </>
  );
}
