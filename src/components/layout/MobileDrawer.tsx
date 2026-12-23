import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { navigation, site } from '../../data/site';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import './MobileDrawer.scss';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <div
      className={cn('mobile-drawer', open && 'is-open')}
      id="mobileDrawer"
      aria-hidden={!open}
      inert={!open}
    >
      <div className="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="Menu mobile">
        <nav className="mobile-drawer__links" aria-label="Menu mobile">
          {navigation.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => cn('drawer-link', isActive && 'active')}
              onClick={onClose}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mobile-drawer__footer">
          <div className="mobile-drawer__contact">
            <p>
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            <a href={site.phoneHrefs[1]}>{site.phones[1]}</a>
            <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a>
          </div>

          <div className="mobile-drawer__actions">
            <div className="mobile-drawer__language">
              <LanguageSwitcher compact />
            </div>
            <Button
              to="/contact"
              variant="gold"
              icon="arrow-right"
              onClick={onClose}
              cursorLabel="Parlons"
            >
              Consultation Gratuite
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
