import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { prefersReducedMotion } from '../core/motion/reduced-motion'

/**
 * Calm scroll reveal: elements marked data-reveal="" fade up once when they enter the viewport.
 * Content already on screen, prerendered HTML without JS and reduced-motion visitors are never
 * hidden. Positions come only from IntersectionObserver entries (no layout reads per element).
 */
export function useReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return
    const decided = new WeakSet<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target
          if (!decided.has(el)) {
            decided.add(el)
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) observer.unobserve(el)
            else el.setAttribute('data-reveal', 'pending')
            continue
          }
          if (!entry.isIntersecting) continue
          el.setAttribute('data-reveal', 'in')
          observer.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    for (const el of document.querySelectorAll('[data-reveal=""]')) observer.observe(el)
    return () => {
      observer.disconnect()
      for (const el of document.querySelectorAll('[data-reveal="pending"]')) el.setAttribute('data-reveal', 'in')
    }
  }, [pathname])
}
