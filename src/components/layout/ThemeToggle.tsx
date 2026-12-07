import { useTheme } from '../../context/ThemeContext';
import { Icon } from '../ui/Icon';
import './ThemeToggle.scss';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Activer le thème clair' : 'Activer le thème sombre'}
      aria-pressed={isDark}
      title={isDark ? 'Thème clair' : 'Thème sombre'}
    >
      <span className="theme-toggle__track" aria-hidden="true">
        <span className="theme-toggle__thumb">
          <Icon name={isDark ? 'sun' : 'moon'} size={14} />
        </span>
      </span>
      <span className="theme-toggle__label">{isDark ? 'Clair' : 'Sombre'}</span>
    </button>
  );
}
