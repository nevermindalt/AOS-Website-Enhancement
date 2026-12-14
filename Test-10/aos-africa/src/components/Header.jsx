import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'
import LangMenu from './LangMenu.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { useI18n } from '../i18n/I18nProvider.jsx'

export const NAV = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/agence', label: 'L’Agence' },
  { to: '/metiers', label: 'Métiers' },
  { to: '/realisations', label: 'Réalisations' },
  { to: '/contact', label: 'Contact' },
]

/** Menu flottant arrondi : devient plus sombre au défilement, menu burger sur mobile. */
export default function Header() {
  const { t } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(scrollY > 10)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className={'header' + (scrolled ? ' scrolled' : '')}>
      <Link className="logo" to="/"><img src="/assets/img/logo-blanc.png" alt="AOS Africa" width="134" height="95" /></Link>
      <nav className={'nav' + (open ? ' open' : '')} aria-label={t('Menu principal')}>
        {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.end}>{t(n.label)}</NavLink>)}
      </nav>
      <LangMenu />
      <ThemeToggle />
      <Link className="hcta" to="/contact">{t('Commencer un projet')} <Icon name="arrow" /></Link>
      <button className="burger" aria-label={t('Ouvrir le menu')} aria-expanded={open} onClick={() => setOpen((o) => !o)}><i /><i /><i /></button>
    </header>
  )
}
