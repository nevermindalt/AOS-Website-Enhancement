import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import projects from '../data/projects.json'
import { useDragSpin } from '../hooks/useDragSpin.js'
import { useI18n } from '../i18n/I18nProvider.jsx'

export const PROJECT_KEYS = ['roch', 'terresiliente', 'fer', 'nivea', 'yoomee', 'afera', 'laposte', 'pavillon', 'badges']
const num = (el, n) => parseFloat(getComputedStyle(el).getPropertyValue(n)) || 1

/** Légende sous une scène 3D : nom du projet survolé (ou invitation à survoler / toucher). */
export function useCaption() {
  const { t } = useI18n()
  const [title, setTitle] = useState(null)
  const def = matchMedia('(hover: none)').matches ? 'Touchez un projet' : 'Survolez un projet'
  const handlers = (name) => ({
    onPointerOver: () => setTitle(name), onPointerOut: () => setTitle(null),
    onFocus: () => setTitle(name), onBlur: () => setTitle(null),
  })
  const caption = (
    <p className={'ring-cap' + (title ? ' on' : '')} aria-live="polite">
      <b>{title ? t(title) : t(def)}</b><span>{t('Voir le projet')} <Icon name="arrow" /></span>
    </p>
  )
  return { caption, handlers }
}

/**
 * Cylindre 3D des réalisations (accueil) : 9 projets en gris, la couleur revient au survol.
 * Tourne tout seul, s'attrape à la souris. Sur mobile / animations réduites : liste simple (.rp-list).
 */
export default function ProjectRing() {
  const { t } = useI18n()
  const stage = useRef(null), spin = useRef(null)
  const { caption, handlers } = useCaption()
  const n = PROJECT_KEYS.length * 6, step = 360 / n

  useDragSpin(stage, spin, {
    speed: 360 / 70000, dir: 1,
    pxToDeg: () => 57.3 / (num(stage.current, '--R') * num(stage.current, '--k')),
    paint: (el, a) => {
      const k = num(stage.current, '--k'), R = num(stage.current, '--R')
      el.style.transform = `scale3d(${k},${k},${k}) translateZ(${-R}px) rotateY(${-a}deg)`
    },
  })
  return (
    <>
      <RingStage stage={stage} spin={spin} n={n} step={step} handlers={handlers} />
      <ul className="rp-list">
        {PROJECT_KEYS.map((k) => (
          <li key={k}>
            <Link to={`/realisations/${k}`}><img src={`/assets/img/ring/${k}-p.jpg`} alt="" loading="lazy" /><span>{t(projects[k].title)}</span></Link>
          </li>
        ))}
      </ul>
      {caption}
    </>
  )
}

function RingStage({ stage, spin, n, step, handlers }) {
  const { t } = useI18n()
  return (
    <div className="ring" style={{ '--n': n }} ref={stage}>
      <div className="ring-spin" ref={spin}>
        {PROJECT_KEYS.map((k, c) => {
          const title = projects[k].title
          return (
            <Link key={k} className="rp" to={`/realisations/${k}`} aria-label={t(title)} data-title={title}
              style={{ '--img': `url(/assets/img/ring/${k}-p.jpg)`, '--gimg': `url(/assets/img/ring/${k}-pg.jpg)` }} {...handlers(title)}>
              {[0, 1, 2, 3, 4].map((j) => <i key={j} className="sl" style={{ '--a': `${((c * 6 + j) * step).toFixed(4)}deg`, '--j': j }} />)}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
