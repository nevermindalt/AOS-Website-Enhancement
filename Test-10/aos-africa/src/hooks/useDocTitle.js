import { useEffect } from 'react'
import { useI18n } from '../i18n/I18nProvider.jsx'

/** Titre de l'onglet traduit. */
export function useDocTitle(title) {
  const { t, lang } = useI18n()
  useEffect(() => { document.title = t(title) }, [title, lang]) // eslint-disable-line react-hooks/exhaustive-deps
}
