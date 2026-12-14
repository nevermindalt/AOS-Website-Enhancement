import Icon from './Icon.jsx'
import { useTheme } from '../lib/theme.jsx'
import { useI18n } from '../i18n/I18nProvider.jsx'

/** Bouton lune / soleil : bascule clair ↔ sombre. */
export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { t } = useI18n()
  return (
    <button className="theme-btn" type="button" aria-pressed={theme === 'light'} aria-label={t('Changer de thème : clair ou sombre')} onClick={toggle}>
      <Icon name="moon" className="moon" />
      <Icon name="sun" className="sun" />
    </button>
  )
}
