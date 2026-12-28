import { useEffect, useState } from 'react'
import { PROCESS_CONTENT, PROCESS_STEPS } from '../../constants/process'
import { useInView } from '../../hooks/useInView'
import { cn } from '../../utils/cn'
import { Container } from '../common/Container'

const WAVE_SEGMENTS = [
  { x: [100, 155, 245, 300], y: [60, 8, 8, 60] },
  { x: [300, 355, 445, 500], y: [60, 112, 112, 60] },
  { x: [500, 555, 645, 700], y: [60, 8, 8, 60] },
  { x: [700, 755, 845, 900], y: [60, 112, 112, 60] },
]

const TRAIL_DOTS = [
  { offset: 0, sizeClass: 'h-[18px] w-[18px]', colorClass: 'bg-[#0066ff] shadow-[0_0_12px_rgba(0,102,255,0.45)]' },
  { offset: 0.028, sizeClass: 'h-[13px] w-[13px]', colorClass: 'bg-[#22d3ee] shadow-[0_0_10px_rgba(34,211,238,0.4)]' },
  { offset: 0.054, sizeClass: 'h-[9px] w-[9px]', colorClass: 'bg-[#a855f7] shadow-[0_0_8px_rgba(168,85,247,0.4)]' },
]

function cubicBezier(p0, p1, p2, p3, t) {
  const u = 1 - t
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3
}

function getWavePoint(progress) {
  const clamped = Math.max(0, Math.min(1, progress))
  const scaled = clamped * WAVE_SEGMENTS.length
  const segIndex = Math.min(WAVE_SEGMENTS.length - 1, Math.floor(scaled))
  const t = clamped === 1 ? 1 : scaled - segIndex
  const seg = WAVE_SEGMENTS[segIndex]
  const x = cubicBezier(seg.x[0], seg.x[1], seg.x[2], seg.x[3], t)
  const y = cubicBezier(seg.y[0], seg.y[1], seg.y[2], seg.y[3], t)
  return {
    leftPercent: x / 10,
    topPx: -20 + y,
  }
}

function getStepProximity(progress, index, total) {
  const stepProgress = index / (total - 1)
  const distance = Math.abs(progress - stepProgress)
  const radius = 0.115
  if (distance >= radius) return 0
  return 1 - distance / radius
}

/**
 * Five-step product delivery process section with scroll-triggered reveal and flowing curve dot trail.
 */
export function ProcessSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.22 })
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isInView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frameId
    let startTime = null
    const cycleDuration = 7500

    const tick = (timestamp) => {
      if (startTime === null) startTime = timestamp
      const elapsed = (timestamp - startTime) % cycleDuration
      setProgress(elapsed / cycleDuration)
      frameId = requestAnimationFrame(tick)
    }

    const delayTimer = setTimeout(() => {
      frameId = requestAnimationFrame(tick)
    }, 650)

    return () => {
      clearTimeout(delayTimer)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [isInView])

  return (
    <section id="about" ref={sectionRef} className="bg-white py-16 sm:py-20 lg:py-28">
      <Container fluid>
        {/* Section Heading */}
        <div
          className={cn(
            'max-w-2xl transition-all duration-700 ease-out',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          <h2 className="font-heading text-[1.85rem] font-bold tracking-[-0.02em] text-[#0b1120] sm:text-[2.25rem] lg:text-[2.5rem]">
            {PROCESS_CONTENT.title}
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-500 sm:text-[15.5px]">
            {PROCESS_CONTENT.subtitle}
          </p>
        </div>

        {/* Desktop & Tablet Horizontal Flowing Timeline */}
        <div className="relative mt-14 hidden md:block lg:mt-16">
          {/* Sinusoidal dashed connector revealed on scroll */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            className={cn(
              'pointer-events-none absolute -top-5 left-0 h-[120px] w-full',
              isInView ? 'animate-wave-reveal' : 'opacity-0',
            )}
            fill="none"
          >
            <path
              d="M 100 60 C 155 8, 245 8, 300 60 C 355 112, 445 112, 500 60 C 555 8, 645 8, 700 60 C 755 112, 845 112, 900 60"
              stroke="#93b4f5"
              strokeWidth="2.4"
              strokeDasharray="7 8"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Traveling 3-dot gradient trail along the Bezier curve */}
          {TRAIL_DOTS.map((trail) => {
            const trailProgress = progress - trail.offset
            const isVisible = isInView && trailProgress >= 0
            const point = getWavePoint(trailProgress)

            return (
              <span
                key={trail.offset}
                aria-hidden="true"
                style={{ left: `${point.leftPercent}%`, top: `${point.topPx}px` }}
                className={cn(
                  'pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300',
                  trail.sizeClass,
                  trail.colorClass,
                  isVisible ? 'opacity-100' : 'opacity-0',
                )}
              />
            )
          })}

          <div className="relative z-20 grid grid-cols-5">
            {PROCESS_STEPS.map((step, index) => {
              const proximity = isInView ? getStepProximity(progress, index, PROCESS_STEPS.length) : 0
              const isHighlighted = proximity > 0.25

              return (
                <div
                  key={step.id}
                  style={{ transitionDelay: `${index * 120}ms` }}
                  className={cn(
                    'group flex flex-col items-center px-2 text-center transition-all duration-700 ease-out lg:px-3',
                    isInView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
                  )}
                >
                  <div
                    className={cn(
                      'relative flex h-20 w-20 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.09]',
                      isHighlighted && '-translate-y-1 scale-[1.08]',
                    )}
                  >
                    {/* Soft luminous outer halo aura */}
                    <span
                      aria-hidden="true"
                      style={{ opacity: proximity > 0 ? Math.min(1, proximity * 1.15) : undefined }}
                      className={cn(
                        'pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.24)_0%,rgba(59,130,246,0.16)_52%,rgba(147,51,234,0)_74%)] transition-opacity duration-300',
                        proximity === 0 && 'opacity-0 group-hover:opacity-100',
                      )}
                    />

                    {/* Resting thin slate ring */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-slate-200/90 shadow-[0_6px_20px_rgba(15,23,42,0.05)]"
                    />

                    {/* Vivid blue-to-purple gradient ring revealed on dot proximity or hover */}
                    <span
                      aria-hidden="true"
                      style={{ opacity: proximity > 0 ? Math.min(1, proximity * 1.2) : undefined }}
                      className={cn(
                        'pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-[#0074ff] via-[#5b4ef5] to-[#9333ea] transition-opacity duration-300',
                        proximity === 0 && 'opacity-0 group-hover:opacity-100',
                      )}
                    />

                    {/* Crisp white inner disc + icon */}
                    <div className="relative z-10 flex h-[calc(100%-5px)] w-[calc(100%-5px)] items-center justify-center rounded-full bg-white text-[#1d70f5]">
                      <i
                        className={cn(
                          step.iconClass,
                          'text-[22px] transition-transform duration-300 group-hover:scale-110',
                          isHighlighted && 'scale-110',
                        )}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <h3
                    className={cn(
                      'mt-5 font-heading text-[16px] font-bold transition-colors duration-300 group-hover:text-[#0052cc] lg:text-[17px]',
                      isHighlighted ? 'text-[#0052cc]' : 'text-[#0b1120]',
                    )}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[190px] text-[13.5px] leading-snug text-slate-500 lg:text-[14px]">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="relative mt-10 space-y-6 md:hidden">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.id}
              style={{ transitionDelay: `${index * 110}ms` }}
              className={cn(
                'relative flex items-start gap-4 transition-all duration-600 ease-out',
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
              )}
            >
              {index < PROCESS_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-16 left-8 h-[calc(100%-24px)] w-px border-l-2 border-dashed border-[#93b4f5]"
                />
              )}
              <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-slate-200/90 bg-white text-[#1d70f5] shadow-[0_4px_14px_rgba(15,23,42,0.05)]">
                <i className={`${step.iconClass} text-[19px]`} aria-hidden="true" />
              </div>
              <div className="pt-2">
                <h3 className="font-heading text-[16px] font-bold text-[#0b1120]">{step.title}</h3>
                <p className="mt-1 text-[14px] text-slate-500">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
