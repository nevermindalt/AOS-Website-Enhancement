import { useEffect, useRef, useState } from 'react'
import { LANGS, useI18n } from '../i18n/I18nProvider.jsx'

const R = (a, b) => (
  <svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{a}{b}</svg>
)
const FLAGS = {
  fr: R(<><rect width="8" height="24" fill="#1f3f94" /><rect x="8" width="8" height="24" fill="#fff" /><rect x="16" width="8" height="24" fill="#e1293a" /></>),
  en: R(<><rect width="24" height="24" fill="#1b3a8a" /><path d="M0 0l24 24M24 0L0 24" stroke="#fff" strokeWidth="4.4" /><path d="M0 0l24 24M24 0L0 24" stroke="#d1202f" strokeWidth="1.6" /><path d="M12 0v24M0 12h24" stroke="#fff" strokeWidth="7" /><path d="M12 0v24M0 12h24" stroke="#d1202f" strokeWidth="4" /></>),
  es: R(<><rect width="24" height="24" fill="#c8202f" /><rect y="6" width="24" height="12" fill="#f5c518" /></>),
  pt: R(<><rect width="24" height="24" fill="#d2202f" /><rect width="9.6" height="24" fill="#0b7a3b" /></>, <><circle cx="9.6" cy="12" r="4.4" fill="#f5c518" /><circle cx="9.6" cy="12" r="2.4" fill="#1b3a8a" /></>),
}

/** Sélecteur de langue : drapeaux ronds FR / EN / PT / ES, utilisable au clavier. */
export default function LangMenu() {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const box = useRef(null), btn = useRef(null), menu = useRef(null)

  useEffect(() => {
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('click', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('click', away); document.removeEventListener('keydown', esc) }
  }, [])

  useEffect(() => {
    if (open) menu.current?.querySelector('[aria-selected=true]')?.focus()
  }, [open])

  const choose = (code) => { setLang(code); setOpen(false); btn.current?.focus() }
  const onKey = (e) => {
    const items = [...menu.current.children], i = items.indexOf(document.activeElement)
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus() }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus() }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(document.activeElement.dataset.v) }
  }

  return (
    <div className="lang notranslate lang-ui" ref={box}>
      <button type="button" className="lang-btn" ref={btn} aria-haspopup="listbox" aria-expanded={open} aria-label={t('Langue')} onClick={() => setOpen((o) => !o)}>
        <span className="fl">{FLAGS[lang]}</span><b>{lang.toUpperCase()}</b><i className="chev" />
      </button>
      <ul className="lang-menu" role="listbox" hidden={!open} ref={menu} onKeyDown={onKey}>
        {LANGS.map((l) => (
          <li key={l.code} role="option" tabIndex={-1} data-v={l.code} aria-selected={l.code === lang} onClick={() => choose(l.code)}>
            <span className="fl">{FLAGS[l.code]}</span>{l.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
