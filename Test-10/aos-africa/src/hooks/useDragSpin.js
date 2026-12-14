import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from './useInView.js'

/**
 * Cylindre « attrapable » : tourne seul ; quand la souris est dessus on le fait tourner en glissant.
 * Un simple clic ouvre toujours le lien, un glisser non.
 * opts : { speed (deg/ms), dir (1|-1), pxToDeg(), paint(spinEl, angle) }
 */
export function useDragSpin(stageRef, spinRef, opts) {
  const o = useRef(opts)
  o.current = opts
  useEffect(() => {
    const stage = stageRef.current, spin = spinRef.current
    if (!stage || !spin) return
    const reduce = prefersReducedMotion()
    spin.style.animation = 'none'
    let ang = 0, vel = 0, drag = false, over = false, lx = 0, moved = 0, leaveAt = 0, vis = true, last = performance.now(), raf = 0
    const io = new IntersectionObserver((es) => (vis = es[0].isIntersecting), { rootMargin: '100px' })
    io.observe(stage)

    const noDrag = (e) => e.preventDefault()
    const enter = (e) => { if (e.pointerType === 'mouse') over = true }
    const leave = (e) => { if (e.pointerType === 'mouse') { over = false; leaveAt = performance.now() } }
    const down = (e) => { if (e.button !== 0) return; drag = true; lx = e.clientX; moved = 0; vel = 0 }
    const move = (e) => {
      if (!drag) return
      const dx = e.clientX - lx; lx = e.clientX; moved += Math.abs(dx)
      if (moved > 6) { stage.classList.add('drag'); const d = dx * o.current.pxToDeg(); ang -= d * o.current.dir; vel = (-d * o.current.dir) / 16 }
    }
    const up = () => { drag = false; stage.classList.remove('drag'); leaveAt = performance.now() }
    const click = (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation() } moved = 0 }
    stage.addEventListener('dragstart', noDrag)
    stage.addEventListener('pointerenter', enter)
    stage.addEventListener('pointerleave', leave)
    stage.addEventListener('pointerdown', down)
    stage.addEventListener('click', click, true)
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)

    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(now - last, 64); last = now
      if (!vis) return
      const auto = !drag && !over && now - leaveAt > 500 && !reduce
      if (auto) { vel *= Math.pow(0.9, dt / 16); ang += o.current.speed * dt + vel * dt }
      else if (!drag) { vel *= Math.pow(0.94, dt / 16); ang += vel * dt }
      o.current.paint(spin, ang)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      stage.removeEventListener('dragstart', noDrag); stage.removeEventListener('pointerenter', enter); stage.removeEventListener('pointerleave', leave)
      stage.removeEventListener('pointerdown', down); stage.removeEventListener('click', click, true)
      removeEventListener('pointermove', move); removeEventListener('pointerup', up)
    }
  }, [stageRef, spinRef])
}
