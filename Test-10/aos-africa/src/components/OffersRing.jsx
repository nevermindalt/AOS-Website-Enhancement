import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { useI18n } from '../i18n/I18nProvider.jsx'

const GAP = 18, SPD = 0.06
const D = { spin: 4000, toGrid: 1500, hold: 7000, toRing: 1500 } // 4 s d'anneau, 7 s en grille 3×3
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const norm = (a) => ((a % 360) + 540) % 360 - 180

/**
 * Les 9 offres : défilent en anneau 3D (4 s), puis chacune prend sa place dans une grille 3×3 (7 s), et ainsi de suite.
 * Se fige au survol, s'attrape à la souris. Écran large uniquement (sur mobile : simples cartes).
 */
export default function OffersRing({ offers }) {
  const { t } = useI18n()
  const box = useRef(null)

  useEffect(() => {
    const el = box.current
    const mq = matchMedia('(min-width: 900px)'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const cards = [...el.children], N = cards.length, STEP = 360 / N
    let cw, ch, R, on = false, vis = true, hover = false, phase = 'spin', t0 = performance.now(), last = t0, S = 0, raf = 0
    let dragging = false, lx = 0, moved = 0

    const geo = () => {
      const W = el.clientWidth
      cw = Math.floor((W - 2 * GAP) / 3); ch = 196; R = ((cw + GAP) / (2 * Math.sin(Math.PI / N))) * 1.02
      el.style.setProperty('--cw', cw + 'px'); el.style.setProperty('--ch', ch + 'px'); el.style.setProperty('--oh', 3 * ch + 2 * GAP + 30 + 'px')
    }
    const render = (b) => cards.forEach((c, i) => {
      const a = norm(i * STEP + S), rad = (a * Math.PI) / 180
      const gx = ((i % 3) - 1) * (cw + GAP), gy = (Math.floor(i / 3) - 1) * (ch + GAP)
      const x = R * Math.sin(rad) * (1 - b) + gx * b, y = gy * b, z = (R * Math.cos(rad) - R) * (1 - b), r = a * (1 - b)
      c.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${r.toFixed(2)}deg)`
    })
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(now - last, 64); last = now
      if (!mq.matches || reduce) { if (on) { on = false; cards.forEach((c) => (c.style.transform = '')) } return }
      if (!on) { on = true; geo(); t0 = now }
      if (!vis) { t0 += dt; return }
      const frozen = hover && (phase === 'spin' || phase === 'hold')
      if (frozen) t0 += dt
      const e = now - t0
      let b
      if (phase === 'spin') { if (!frozen) S += dt * SPD; b = 0; if (e >= D.spin) { phase = 'toGrid'; t0 = now } }
      else if (phase === 'toGrid') { const k = Math.min(1, e / D.toGrid); b = ease(k); S += dt * SPD * (1 - k); if (k >= 1) { phase = 'hold'; t0 = now } }
      else if (phase === 'hold') { b = 1; if (e >= D.hold) { phase = 'toRing'; t0 = now } }
      else { const k = Math.min(1, e / D.toRing); b = 1 - ease(k); S += dt * SPD * k; if (k >= 1) { phase = 'spin'; t0 = now } }
      render(b)
    }
    const noDrag = (e) => e.preventDefault()
    const down = (e) => { if (e.button !== 0 || !mq.matches) return; dragging = true; lx = e.clientX; moved = 0 }
    const move = (e) => {
      if (!dragging) return
      const dx = e.clientX - lx; lx = e.clientX; moved += Math.abs(dx)
      if (moved > 6) {
        el.classList.add('drag')
        if (phase === 'hold') { phase = 'toRing'; t0 = performance.now() } // attraper la grille la remet en anneau
        if (phase === 'spin' || phase === 'toRing') S += (dx * 57.3) / R
      }
    }
    const up = () => { dragging = false; el.classList.remove('drag') }
    const click = (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation() } moved = 0 }
    const resize = () => { if (on) geo() }
    const enter = () => (hover = true), leave = () => (hover = false)
    const io = new IntersectionObserver((es) => (vis = es[0].isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    el.addEventListener('dragstart', noDrag); el.addEventListener('pointerdown', down); el.addEventListener('click', click, true)
    el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave); el.addEventListener('focusin', enter); el.addEventListener('focusout', leave)
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('resize', resize)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      el.removeEventListener('dragstart', noDrag); el.removeEventListener('pointerdown', down); el.removeEventListener('click', click, true)
      el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave); el.removeEventListener('focusin', enter); el.removeEventListener('focusout', leave)
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('resize', resize)
      cards.forEach((c) => (c.style.transform = ''))
    }
  }, [])

  return (
    <div className="offers3d" ref={box}>
      {offers.map((o) => (
        <Link key={o.title} className="oc" to="/contact">
          <span className="xi"><Icon name={o.icon} /></span>
          <h3>{t(o.title)}</h3>
          <p>{t(o.text)}</p>
          <span className="go"><Icon name="arrow" /></span>
        </Link>
      ))}
    </div>
  )
}
