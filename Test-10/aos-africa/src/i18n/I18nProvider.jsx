import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from './en.json'
import pt from './pt.json'
import es from './es.json'

/**
 * Traduction intégrée (aucun service externe).
 * Le français est la langue source : chaque texte du site sert de clé (voir t()).
 * Pour ajouter / corriger une traduction : modifier src/i18n/{en,pt,es}.json,
 * puis lancer `npm run check:i18n` pour détecter les textes sans traduction.
 */
export const LANGS = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'pt', label: 'Português' },
  { code: 'es', label: 'Español' },
]
const DICTS = { en, pt, es }
const KEY = 'aos-lang'
const norm = (s) => s.replace(/\s+/g, ' ').trim()

const read = () => {
  try {
    const v = localStorage.getItem(KEY)
    return LANGS.some((l) => l.code === v) ? v : 'fr'
  } catch {
    return 'fr'
  }
}

const Ctx = createContext({ lang: 'fr', setLang: () => {}, t: (s) => s })

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(read)

  const setLang = useCallback((code) => {
    const next = LANGS.some((l) => l.code === code) ? code : 'fr'
    setLangState(next)
    try {
      next === 'fr' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, next)
    } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => {
    const dict = lang === 'fr' ? null : DICTS[lang] || {}
    const t = (s) => (dict && typeof s === 'string' ? dict[norm(s)] || s : s)
    return { lang, setLang, t }
  }, [lang, setLang])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useI18n = () => useContext(Ctx)
