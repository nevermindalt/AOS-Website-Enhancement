import { useEffect, useState } from 'react'

/** true quand l'élément (ref) est à l'écran — sert à mettre en pause les animations hors écran. */
export function useInView(ref, options = { rootMargin: '100px' }) {
  const [vis, setVis] = useState(true)
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), options)
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref]) // eslint-disable-line react-hooks/exhaustive-deps
  return vis
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const hasHover = () => matchMedia('(hover: hover)').matches
