import { useEffect } from 'react'

/** Fait apparaître en douceur les éléments [data-r] quand ils entrent à l'écran (à rappeler à chaque changement de page). */
export function useReveal(dep) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    document.querySelectorAll('[data-r]:not(.in)').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}
