import Button from './Button.jsx'
import { useI18n } from '../i18n/I18nProvider.jsx'

/** Grand bandeau « Ensemble, donnons vie à vos idées » (avant le pied de page). */
export default function Cta({ label = 'Commencer un projet', to = '/contact' }) {
  const { t } = useI18n()
  return (
    <section className="dk-cta">
      <div className="dk-cta-in" data-r="up">
        <img src="/assets/img/cta2.jpg" alt="" loading="lazy" />
        <div className="dk-cta-t">
          <span className="dk-eyebrow">{t('Ensemble, allons plus loin')}</span>
          <h2>{t('Ensemble, donnons vie')} <em>{t('à vos idées')}</em></h2>
          <p>{t('Parlons de votre projet et construisons ensemble une communication qui fait la différence.')}</p>
          <Button to={to}>{label}</Button>
        </div>
      </div>
    </section>
  )
}
