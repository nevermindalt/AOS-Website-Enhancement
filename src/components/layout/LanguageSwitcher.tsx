import { useEffect, useRef, useState } from 'react';
import './LanguageSwitcher.scss';

const languages = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'pt', label: 'Português' },
  { code: 'es', label: 'Español' }
] as const;

type LanguageCode = (typeof languages)[number]['code'];

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const stored = window.localStorage.getItem('aos-lang');
    return languages.some((item) => item.code === stored) ? (stored as LanguageCode) : 'fr';
  });
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = language;

    const setLanguageInPage = () => {
      const translator = (window as Window & { AOS_setLang?: (code: string) => void }).AOS_setLang;
      translator?.(language);
    };

    if ((window as Window & { AOS_setLang?: (code: string) => void }).AOS_setLang) {
      setLanguageInPage();
      return;
    }

    const dataScript = document.createElement('script');
    dataScript.src = '/test-8/assets/js/i18n-data.js';
    dataScript.onload = () => {
      const translatorScript = document.createElement('script');
      translatorScript.src = '/test-8/assets/js/i18n.js';
      translatorScript.onload = setLanguageInPage;
      document.body.appendChild(translatorScript);
    };
    document.body.appendChild(dataScript);
  }, [language]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const chooseLanguage = (code: LanguageCode) => {
    setLanguage(code);
    window.localStorage.setItem('aos-lang', code);
    document.documentElement.lang = code;
    setOpen(false);
  };

  return (
    <div className={`language-switcher${compact ? ' language-switcher--compact' : ''}`} ref={wrapperRef}>
      <button
        type="button"
        className="language-switcher__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span className={`language-switcher__flag language-switcher__flag--${language}`} aria-hidden="true" />
        <span>{language.toUpperCase()}</span>
      </button>
      {open && (
        <ul className="language-switcher__menu" role="listbox" aria-label="Langue">
          {languages.map((item) => (
            <li key={item.code} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={language === item.code}
                onClick={() => chooseLanguage(item.code)}
              >
                <span className={`language-switcher__flag language-switcher__flag--${item.code}`} aria-hidden="true" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
