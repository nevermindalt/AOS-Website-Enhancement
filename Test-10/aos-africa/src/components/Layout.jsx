import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { useI18n } from '../i18n/I18nProvider.jsx'

/** Coque commune à toutes les pages : lien d'accès rapide, menu, contenu, pied de page. */
export default function Layout() {
  const { pathname, hash } = useLocation()
  const { t } = useI18n()
  const isProject = /^\/realisations\/.+/.test(pathname)

  useEffect(() => { document.body.classList.toggle('proj', isProject) }, [isProject])
  useReveal(pathname)

  // retour en haut à chaque page, ou défilement vers l'ancre (#equipe, #faq, #message…)
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <a className="skip" href="#main">{t('Aller au contenu')}</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
