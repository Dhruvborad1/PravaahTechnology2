import { useEffect, useState } from 'react'
import { STATS_ITEMS } from '../../constants/stats'
import { useInView } from '../../hooks/useInView'
import { cn } from '../../utils/cn'
import { Container } from '../common/Container'

function StatCounter({ target, suffix, isActive }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!isActive) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setValue(target))
      return () => cancelAnimationFrame(frame)
    }

    let frameId
    let startTime = null
    const duration = 1100

    const animate = (timestamp) => {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))

      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
      }
    }

    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [isActive, target])

  return (
    <span>
      {isActive ? value : target}
      {suffix}
    </span>
  )
}

/**
 * Four-card metrics highlight band ("Projects Delivered", "Happy Clients", etc.) with count-up reveal.
 */
export function StatsSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.25 })

  return (
    <section aria-label="Company highlights" ref={sectionRef} className="bg-white py-12 sm:py-16 lg:py-20">
      <Container fluid>
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {STATS_ITEMS.map((item, index) => (
            <div
              key={item.id}
              style={{ transitionDelay: `${index * 80}ms` }}
              className={cn(
                'transition-all duration-600 ease-out',
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
              )}
            >
              <div className="group flex h-full flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white px-3.5 py-6 text-center shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition-all duration-400 ease-out hover:-translate-y-1.5 hover:border-blue-100 hover:shadow-[0_16px_38px_-8px_rgba(0,102,255,0.14)] sm:px-6 sm:py-10">
                <span className="font-heading text-[1.85rem] font-extrabold leading-none tracking-[-0.02em] text-[#0066ff] transition-transform duration-400 ease-out group-hover:scale-105 sm:text-[2.5rem] lg:text-[2.75rem]">
                  <StatCounter target={item.target} suffix={item.suffix} isActive={isInView} />
                </span>
                <span className="mt-2 text-[13px] font-semibold text-slate-600 sm:mt-2.5 sm:text-[14.5px]">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
