import { useEffect, useRef } from 'react'
import logos from '../data/logos.json'
import { useI18n } from '../i18n/I18nProvider.jsx'

const DIRECTIONS = ['right', 'left', 'right'] // haut et bas → droite, milieu → gauche
const OPAQUE = ['canal-plus', 'moov-africa'] // logos à fond plein (pas inversés en blanc)

/** Les 36 marques en 3 lignes qui défilent ; gris → couleur au survol (léger zoom + ombre, sans cadre). */
export default function Brands() {
  const { t } = useI18n()
  const rows = useRef([])

  // pause quand la ligne n'est pas visible ou que l'onglet est caché (économie de batterie)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const els = rows.current.filter(Boolean)
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('paused', !e.isIntersecting)), { rootMargin: '100px' })
    els.forEach((el) => io.observe(el))
    const onVis = () => els.forEach((el) => el.classList.toggle('paused', document.hidden))
    document.addEventListener('visibilitychange', onVis)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis) }
  }, [])

  return (
    <div className="dk-brands">
      <section className="brands">
        <h2>{t('Plus de 150 marques et organisations de renommée nous font confiance')}</h2>
        <div className="rows">
          {DIRECTIONS.map((dir, i) => {
            const items = logos.slice(i * 12, (i + 1) * 12)
            const list = (hidden) => (
              <ul aria-hidden={hidden || undefined}>
                {items.map((l) => (
                  <li key={l.file}>
                    <img src={`/assets/logos/${l.file}.png`} alt={hidden ? '' : l.name} title={l.name} className={OPAQUE.includes(l.file) ? 'opq' : undefined} />
                  </li>
                ))}
              </ul>
            )
            return (
              <div className={`row ${dir}`} key={dir + i} ref={(el) => (rows.current[i] = el)}>
                {list(false)}
                {list(true)}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
