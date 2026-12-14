import { memo, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import africa from '../data/africa.json'
import projects from '../data/projects.json'
import { useCaption } from './ProjectRing.jsx'
import { hasHover, prefersReducedMotion } from '../hooks/useInView.js'
import { useI18n } from '../i18n/I18nProvider.jsx'

/** Petites tuiles (état « désassemblé »). Elles ne changent jamais : rendues une seule fois. */
const Tiles = memo(function Tiles() {
  return africa.regions.map((r) =>
    r.tiles.map(([x, y, bx, by, sx, sy, rot, d], i) => (
      <i key={r.key + i} className="tl" style={{ left: `${x}cqw`, top: `${y}cqw`, '--bg': `url(/assets/img/map/${r.key}-g.jpg)`, '--bp': `${bx}cqw ${by}cqw`, '--bs': `${r.ir[2]}cqw ${r.ir[3]}cqw`, '--sx': `${sx}cqw`, '--sy': `${sy}cqw`, '--r': `${rot}deg`, '--d': `${d}ms` }} />
    )),
  )
})

/** Les 9 grosses pièces 3D (une par projet) : zone cliquable = contour exact de la pièce. */
const Pieces = memo(function Pieces({ handlers, t }) {
  return africa.regions.map((r) => {
    const title = projects[r.key].title
    return (
      <Link key={r.key} className="rg" to={`/realisations/${r.key}`} aria-label={t(title)} {...handlers(title)}>
        <span className="pc" style={{ left: `${r.p[0]}cqw`, top: `${r.p[1]}cqw`, width: `${r.p[2]}cqw`, height: `${r.p[3]}cqw` }}>
          <img src={`/assets/img/map/${r.key}-pg.webp`} alt="" draggable="false" decoding="async" />
          <img className="col" src={`/assets/img/map/${r.key}-pc.webp`} alt="" draggable="false" decoding="async" />
        </span>
        <svg className="hit" viewBox={`0 0 100 ${africa.H}`} preserveAspectRatio="none" aria-hidden="true"><path d={r.d} /></svg>
      </Link>
    )
  })
})

/**
 * Carte d'Afrique 3D des réalisations.
 * - Par défaut : ~160 petites pièces dispersées.
 * - La souris entre dans la zone : les pièces volent à leur place, puis se fondent en 9 grosses pièces (une par projet).
 * - La souris sort : les 9 pièces se brisent à nouveau en petites pièces.
 * - Survol d'un projet : son bloc monte, la couleur apparaît, ombre cuivre ; clic = page du projet.
 * Tactile : la carte s'assemble quand elle est visible. Animations réduites : carte assemblée fixe (CSS).
 */
export default function AfricaMap() {
  const { t } = useI18n()
  const st = useRef(null), inner = useRef(null)
  const { caption, handlers } = useCaption()

  useEffect(() => {
    const el = st.current
    if (!el || prefersReducedMotion()) return
    const fine = hasHover(), inn = inner.current
    let timer = 0, raf = 0, on = false

    const assemble = () => {
      clearTimeout(timer); if (on) return
      on = true; el.classList.add('asm')
      timer = setTimeout(() => el.classList.add('done'), 1500)
    }
    const scatter = () => {
      clearTimeout(timer); if (!on) return
      on = false; el.classList.remove('done')
      timer = setTimeout(() => el.classList.remove('asm'), 380)
    }
    const move = (e) => {
      if (raf || !on) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
        inn.style.setProperty('--ty', (x * 6).toFixed(2) + 'deg'); inn.style.setProperty('--tx', (-y * 5).toFixed(2) + 'deg')
      })
    }
    const tilt0 = () => { inn.style.setProperty('--ty', '0deg'); inn.style.setProperty('--tx', '0deg') }

    let io
    if (fine) {
      el.addEventListener('pointerenter', assemble)
      el.addEventListener('pointerleave', () => { scatter(); tilt0() })
      el.addEventListener('pointermove', move)
      el.addEventListener('focusin', assemble)
      el.addEventListener('focusout', (e) => { if (!el.contains(e.relatedTarget)) scatter() })
    } else {
      io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? assemble() : scatter())), { threshold: 0.35 })
      io.observe(el)
    }
    return () => {
      clearTimeout(timer); cancelAnimationFrame(raf); io && io.disconnect()
      el.removeEventListener('pointerenter', assemble)
      el.classList.remove('asm', 'done')
    }
  }, [])

  return (
    <>
      <div className="amap" ref={st} style={{ '--cell': `${africa.cell}cqw`, '--ar': africa.ar, '--dp': `${africa.depth}cqw` }}>
        <div className="amap-in" ref={inner}>
          <div className="tiles" aria-hidden="true"><Tiles /></div>
          <img className="amap-sh" src="/assets/img/map/shadow.webp" alt="" draggable="false" />
          <Pieces handlers={handlers} t={t} />
        </div>
        <p className="amap-hint" aria-hidden="true">{t(hasHover() ? 'Passez la souris sur la carte pour assembler les projets' : 'Faites défiler pour assembler la carte')}</p>
      </div>
      {caption}
    </>
  )
}
