import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { useI18n } from '../i18n/I18nProvider.jsx'

const X = <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
const PREV = <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
const NEXT = <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>

/** Galerie en mosaïque ; chaque photo s'ouvre dans la visionneuse (flèches, glisser du doigt, Échap). */
export default function Gallery({ images }) {
  const { t } = useI18n()
  const [idx, setIdx] = useState(null) // null = fermée
  const [on, setOn] = useState(false)
  const [src, setSrc] = useState('')
  const [swap, setSwap] = useState(false)
  const last = useRef(null), lb = useRef(null), x0 = useRef(null)
  const n = images.length

  const show = useCallback((i) => {
    const k = (i + n) % n
    setIdx(k); setSwap(true)
    const img = new Image()
    img.onload = img.onerror = () => { setSrc(images[k].l); setSwap(false) }
    img.src = images[k].l
    ;[k + 1, k - 1].forEach((j) => { new Image().src = images[(j + n) % n].l }) // précharge les voisines
  }, [images, n])

  const open = (i) => { last.current = document.activeElement; document.documentElement.classList.add('lbo'); show(i); requestAnimationFrame(() => setOn(true)) }
  const close = useCallback(() => {
    setOn(false); document.documentElement.classList.remove('lbo')
    setTimeout(() => { setIdx(null); setSrc('') }, 220)
    last.current?.focus()
  }, [])

  useEffect(() => { if (on) lb.current?.querySelector('.lb-x')?.focus() }, [on])
  useEffect(() => () => document.documentElement.classList.remove('lbo'), [])

  useEffect(() => {
    if (idx === null) return
    const key = (e) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') show(idx + 1)
      else if (e.key === 'ArrowLeft') show(idx - 1)
      else if (e.key === 'Tab') {
        const f = [...lb.current.querySelectorAll('button')], a = document.activeElement
        if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
      }
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [idx, show, close])

  return (
    <>
      <ul className="xgal" aria-label={t('Galerie photo')}>
        {images.map((im, i) => (
          <li key={im.t} style={{ '--d': `${Math.min(i, 8) * 40}ms` }} data-r="up">
            <button type="button" className="xg" onClick={() => open(i)} aria-label={t('Agrandir la photo')}>
              <img src={im.t} alt="" width={im.w} height={im.h} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      <div className={'lb' + (on ? ' on' : '')} hidden={idx === null} ref={lb} role="dialog" aria-modal="true" aria-label={t('Galerie photo')}
        onClick={(e) => { if (e.target === e.currentTarget || e.target.tagName === 'FIGURE') close() }}
        onPointerDown={(e) => (x0.current = e.clientX)}
        onPointerUp={(e) => { if (x0.current === null) return; const dx = e.clientX - x0.current; x0.current = null; if (Math.abs(dx) > 60) show(idx + (dx < 0 ? 1 : -1)) }}>
        <button type="button" className="lb-x" aria-label={t('Fermer')} onClick={close}>{X}</button>
        <button type="button" className="lb-p" aria-label={t('Image précédente')} onClick={() => show(idx - 1)}>{PREV}</button>
        <button type="button" className="lb-n" aria-label={t('Image suivante')} onClick={() => show(idx + 1)}>{NEXT}</button>
        <figure><img alt="" decoding="async" className={swap ? 'sw' : undefined} src={src || undefined} /></figure>
        <div className="lb-c notranslate" aria-live="polite">{idx !== null ? `${idx + 1} / ${n}` : ''}</div>
      </div>
    </>
  )
}
