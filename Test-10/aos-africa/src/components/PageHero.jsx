import { useI18n } from '../i18n/I18nProvider.jsx'

/** Bannière d'en-tête des pages intérieures (photo arrondie + titre + bouton). */
export default function PageHero({ kicker, title, sub, img, pos = '50% 30%', className = '', children }) {
  const { t } = useI18n()
  return (
    <section className={('pg-hero ' + className).trim()}>
      <img src={`/assets/img/${img}`} alt="" fetchpriority="high" style={{ objectPosition: pos }} />
      <div className="pg-hero-t">
        <span className="dk-eyebrow">{t(kicker)}</span>
        <h1>{title}</h1>
        <p>{t(sub)}</p>
        {children}
      </div>
    </section>
  )
}
