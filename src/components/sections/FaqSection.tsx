import { faqs } from '../../data/faqs';
import { cn } from '../../utils/cn';
import { Accordion } from '../ui/Accordion';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import './FaqSection.scss';

interface FaqSectionProps {
  id?: string;
  limit?: number;
  variant?: 'default' | 'page';
  className?: string;
}

export function FaqSection({ id = 'faq', limit, variant = 'default', className }: FaqSectionProps) {
  const visibleFaqs = limit ? faqs.slice(0, limit) : faqs;

  return (
    <section
      id={id}
      className={cn(
        'section faq-section',
        variant === 'page' ? 'faq-section--page' : 'section--light',
        className
      )}
    >
      <div className="container faq-layout">
        <div className="faq-main">
          <SectionHeader
            eyebrow="Questions fréquentes"
            title={variant === 'page' ? 'Toutes les réponses à vos questions' : 'Foire aux questions'}
            subtitle={
              variant === 'page'
                ? 'Bienvenue dans notre section FAQ. Si vous ne trouvez pas votre réponse, notre équipe est disponible pour échanger avec vous.'
                : 'Tout ce qu’il faut savoir sur notre agence, nos méthodes et nos services.'
            }
          />

          <Accordion items={visibleFaqs} initialOpen={0} />

          {limit && limit < faqs.length && (
            <div className="faq-main__more">
              <Button to="/faq" variant="ghost" icon="arrow-right" cursorLabel="FAQ">
                Voir toutes les questions
              </Button>
            </div>
          )}
        </div>

        <aside className="faq-aside">
          <div className="faq-aside__icon" aria-hidden="true">
            <Icon name="sparkles" size={26} />
          </div>
          <span className="eyebrow">Besoin d’un éclairage ?</span>
          <h3>Une question spécifique à votre projet ?</h3>
          <p>
            Parlons de vos enjeux. Nous vous répondons sous 24 heures ouvrées avec une première
            lecture de vos besoins.
          </p>
          <Button to="/contact" variant="gold" icon="arrow-right" fullWidth cursorLabel="Parlons">
            Contacter l’agence
          </Button>
          <a className="faq-aside__phone" href="tel:+2250171696935">
            <Icon name="phone" size={16} />
            +225 01 71 69 69 35
          </a>
        </aside>
      </div>
    </section>
  );
}
