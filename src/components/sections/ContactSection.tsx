import { useState, type ChangeEvent, type FormEvent } from 'react';
import { services } from '../../data/services';
import { site, socialLinks } from '../../data/site';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import './ContactSection.scss';

interface ContactSectionProps {
  id?: string;
  variant?: 'default' | 'page';
  className?: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  subject: services[0]?.title ?? 'Conseils & Stratégie',
  message: '',
  consent: false
};

export function ContactSection({ id = 'contact', variant = 'default', className }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const Heading = variant === 'page' ? 'h2' : 'h3';

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = event.target;
    const nextValue = type === 'checkbox' ? (event.target as HTMLInputElement).checked : value;

    setValues((current) => ({ ...current, [name]: nextValue }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) nextErrors.name = 'Merci d’indiquer votre nom.';
    if (!values.email.trim()) {
      nextErrors.email = 'Merci d’indiquer votre email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'Merci d’indiquer une adresse email valide.';
    }
    if (!values.message.trim()) {
      nextErrors.message = 'Merci de décrire votre besoin.';
    } else if (values.message.trim().length < 12) {
      nextErrors.message = 'Votre message est un peu court pour nous permettre de vous répondre.';
    }
    if (!values.consent) nextErrors.consent = 'Merci d’accepter le traitement de vos données.';

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstError = document.querySelector<HTMLElement>('.contact-form [aria-invalid="true"]');
      firstError?.focus();
      return;
    }

    const mailBody = [
      `Nom : ${values.name}`,
      `Email : ${values.email}`,
      `Téléphone : ${values.phone || 'Non renseigné'}`,
      `Besoin : ${values.subject}`,
      '',
      values.message
    ].join('\n');

    window.location.href = `mailto:${site.emails[0]}?subject=${encodeURIComponent(`Contact depuis le site - ${values.subject}`)}&body=${encodeURIComponent(mailBody)}`;
    setSubmitted(true);
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id={id}
      className={cn(
        'section contact-section',
        variant === 'page' ? 'contact-section--page' : 'section--surface',
        className
      )}
    >
      <div className="container">
        {variant !== 'page' && (
          <SectionHeader
            eyebrow="Contact"
            title="Commencez la conversation"
            subtitle="Un projet, une ambition, une question ? Écrivez-nous et construisons ensemble la prochaine étape de votre marque."
          />
        )}

        <div className="contact-card">
          <aside className="contact-info">
            <span className="eyebrow">AOS Africa - Abidjan</span>
            <h2>Nous sommes là pour vous.</h2>
            <p className="contact-info__intro">
              Une équipe disponible, à l’écoute de vos réalités, pour vous proposer une réponse claire
              et adaptée à vos enjeux.
            </p>

            <div className="contact-info__list">
              <a className="contact-info__item" href={site.phoneHrefs[0]}>
                <span className="contact-info__icon" aria-hidden="true">
                  <Icon name="phone" size={18} />
                </span>
                <span>
                  <small>Téléphone</small>
                  {site.phones[0]}
                </span>
              </a>
              <a className="contact-info__item" href={site.phoneHrefs[1]}>
                <span className="contact-info__icon" aria-hidden="true">
                  <Icon name="phone" size={18} />
                </span>
                <span>
                  <small>Mobile</small>
                  {site.phones[1]}
                </span>
              </a>
              <a className="contact-info__item" href={`mailto:${site.emails[0]}`}>
                <span className="contact-info__icon" aria-hidden="true">
                  <Icon name="mail" size={18} />
                </span>
                <span>
                  <small>Email</small>
                  {site.emails[0]}
                </span>
              </a>
              <div className="contact-info__item">
                <span className="contact-info__icon" aria-hidden="true">
                  <Icon name="map-pin" size={18} />
                </span>
                <span>
                  <small>Adresse</small>
                  {site.address.line1}, {site.address.line2}
                </span>
              </div>
              <div className="contact-info__item">
                <span className="contact-info__icon" aria-hidden="true">
                  <Icon name="clock" size={18} />
                </span>
                <span>
                  <small>Horaires</small>
                  {site.hours}
                </span>
              </div>
            </div>

            <div className="contact-info__socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <Icon name={social.icon} size={16} />
                </a>
              ))}
            </div>
          </aside>

          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success" role="status" aria-live="polite">
                <span className="contact-success__icon" aria-hidden="true">
                  <Icon name="check" size={30} />
                </span>
                <span className="eyebrow">Message envoyé</span>
                <Heading>Merci {values.name.split(' ')[0]} !</Heading>
                <p>
                  Votre demande a bien été prise en compte. Notre équipe vous recontactera très
                  prochainement à l’adresse <strong>{values.email}</strong>.
                </p>
                <Button variant="ghost" icon="arrow-left" onClick={resetForm}>
                  Envoyer un autre message
                </Button>
              </div>
            ) : (
              <>
                <div className="contact-form__header">
                  <span className="eyebrow">Envoyez-nous un message</span>
                  <Heading>Parlons de votre projet.</Heading>
                  <p>Les champs marqués d’un astérisque sont obligatoires.</p>
                </div>

                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="contact-name">Nom complet *</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Votre nom"
                        value={values.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                      />
                      {errors.name && (
                        <span className="form-error" id="error-name">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-email">Email *</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="vous@entreprise.com"
                        value={values.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                      />
                      {errors.email && (
                        <span className="form-error" id="error-email">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="contact-phone">Téléphone</label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+225 …"
                        value={values.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-subject">Votre besoin</label>
                      <select
                        id="contact-subject"
                        name="subject"
                        value={values.subject}
                        onChange={handleChange}
                      >
                        {services.map((service) => (
                          <option value={service.title} key={service.id}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Autre demande">Autre demande</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message">Votre message *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Décrivez votre projet, vos objectifs et votre échéance…"
                      value={values.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                    />
                    {errors.message && (
                      <span className="form-error" id="error-message">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <div className="form-consent">
                    <label>
                      <input
                        type="checkbox"
                        name="consent"
                        checked={values.consent}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? 'error-consent' : undefined}
                      />
                      <span>
                        J’accepte que mes données soient utilisées pour être recontacté au sujet de ma
                        demande. *
                      </span>
                    </label>
                    {errors.consent && (
                      <span className="form-error" id="error-consent">
                        {errors.consent}
                      </span>
                    )}
                  </div>

                  <Button type="submit" variant="primary" icon="send" iconPosition="left" size="lg">
                    Envoyer le message
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
