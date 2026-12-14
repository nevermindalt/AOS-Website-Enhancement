import { useI18n } from '../i18n/I18nProvider.jsx'

/**
 * En-tête de section : sur-titre, titre (le <em> reste en italique cuivre) et texte.
 * title : tableau de morceaux JSX/texte. Ex : title={['Harmonie Créative,', <em key="e">Excellence Opérationnelle</em>]}
 */
export default function SectionHead({ eyebrow, title, text, center = false }) {
  const { t } = useI18n()
  return (
    <div className={'sh' + (center ? ' center' : '')}>
      <div className="dk-eyebrow" data-r="up">{t(eyebrow)}</div>
      <h2 className="dk-h2" data-r="up">{title}</h2>
      {text && <p className="dk-p" data-r="up">{t(text)}</p>}
    </div>
  )
}
