import { useEffect, useState } from 'react'

/**
 * Tracks whether the window has scrolled past a pixel threshold.
 * @param {number} [threshold=10]
 * @returns {boolean}
 */
export function useScrolled(threshold = 10) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > threshold)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return isScrolled
}
