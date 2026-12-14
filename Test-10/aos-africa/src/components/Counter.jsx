import { useEffect, useRef } from 'react'

/** Chiffre qui s'incrémente quand il arrive à l'écran. value : "+700", "4.9"… */
export default function Counter({ value, as: Tag = 'b' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const plus = value.startsWith('+') ? '+' : '', end = parseFloat(value), dec = value.includes('.') ? 1 : 0
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t) => {
        const k = Math.min((t - t0) / 1400, 1)
        el.textContent = k < 1 ? plus + (end * (1 - Math.pow(1 - k, 3))).toFixed(dec) : value
        if (k < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value])
  return <Tag ref={ref}>{value}</Tag>
}
