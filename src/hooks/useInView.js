import { useEffect, useRef, useState } from 'react'

/**
 * Observes when a referenced element scrolls into the viewport.
 * @param {{ threshold?: number, rootMargin?: string, once?: boolean }} [options]
 * @returns {[import('react').RefObject<HTMLElement | null>, boolean]}
 */
export function useInView({ threshold = 0.2, rootMargin = '0px 0px -60px 0px', once = true } = {}) {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (once) observer.unobserve(element)
        } else if (!once) {
          setIsInView(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, isInView]
}
