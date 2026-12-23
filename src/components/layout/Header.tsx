import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navigation, site } from '../../data/site';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { ThemeToggle } from './ThemeToggle';
import { MobileDrawer } from './MobileDrawer';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import './Header.scss';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useLockBodyScroll(isDrawerOpen);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 40);

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  useEffect(() => {
    setIsDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1141px)');
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsDrawerOpen(false);
    };

    desktopQuery.addEventListener('change', handleDesktopChange);
    return () => desktopQuery.removeEventListener('change', handleDesktopChange);
  }, []);

  const isTransparent = !isScrolled && !isDrawerOpen;

  return (
    <>
      <header
        className={cn(
          'site-header',
          isScrolled && 'is-scrolled',
          isTransparent && 'site-header--transparent',
          isDrawerOpen && 'is-drawer-open'
        )}
      >
        <div className="container header-inner">
          <Link to="/" className="brand-logo">
            <img src={site.logos.mark} alt="Logo AOS Africa" width="50" height="50" />
          </Link>

          <nav className="main-nav" aria-label="Navigation principale">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => cn('nav-link', isActive && 'active')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              className={cn('nav-toggle', isDrawerOpen && 'is-active')}
              id="navToggle"
              type="button"
              aria-label={isDrawerOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isDrawerOpen}
              aria-controls="mobileDrawer"
              onClick={() => setIsDrawerOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <MobileDrawer open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      </header>

      {isDrawerOpen && (
        <div
          className="header-backdrop"
          onClick={() => setIsDrawerOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
