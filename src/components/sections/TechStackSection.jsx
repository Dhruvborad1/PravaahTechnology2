import { useCallback, useEffect, useRef, useState } from 'react'
import {
  TECH_CATEGORIES,
  TECH_STACK_CONTENT,
  TECH_TOOLS_BY_CATEGORY,
} from '../../constants/techStack'
import { useInView } from '../../hooks/useInView'
import { cn } from '../../utils/cn'
import { Container } from '../common/Container'
import { ToolLogo } from '../common/ToolLogo'

/**
 * Filterable technology and tools showcase grid ("Languages and tools we use").
 */
export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('web')
  const [indicator, setIndicator] = useState(null)
  const [sectionRef, isInView] = useInView({ threshold: 0.15 })
  const tabListRef = useRef(null)
  const tabRefs = useRef({})

  const measureIndicator = useCallback((categoryId) => {
    const activeButton = tabRefs.current[categoryId]
    if (!activeButton) return

    setIndicator({
      left: activeButton.offsetLeft,
      top: activeButton.offsetTop,
      width: activeButton.offsetWidth,
      height: activeButton.offsetHeight,
    })
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => measureIndicator(activeCategory))

    const tabListEl = tabListRef.current
    if (!tabListEl || typeof ResizeObserver === 'undefined') {
      return () => cancelAnimationFrame(frame)
    }

    const observer = new ResizeObserver(() => measureIndicator(activeCategory))
    observer.observe(tabListEl)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [activeCategory, measureIndicator])

  const tools = TECH_TOOLS_BY_CATEGORY[activeCategory] ?? TECH_TOOLS_BY_CATEGORY.web

  return (
    <section id="tech-stack" ref={sectionRef} className="bg-white py-16 sm:py-20 lg:py-24">
      <Container fluid>
        {/* Centered Header */}
        <div
          className={cn(
            'mx-auto max-w-2xl text-center transition-all duration-700 ease-out',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          <h2 className="font-heading text-[1.85rem] font-bold tracking-[-0.02em] text-[#0b1120] sm:text-[2.25rem] lg:text-[2.5rem]">
            {TECH_STACK_CONTENT.title}
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-500 sm:text-[15.5px]">
            {TECH_STACK_CONTENT.subtitle}
          </p>
        </div>

        {/* Service Filter Tabs with Sliding Gradient Pill */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Service categories"
          className={cn(
            'relative mx-auto mt-8 flex w-fit max-w-full flex-wrap items-center justify-center gap-2.5 transition-all duration-700 ease-out sm:gap-3',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          {indicator && (
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
                width: `${indicator.width}px`,
                height: `${indicator.height}px`,
              }}
              className="pointer-events-none absolute top-0 left-0 z-0 rounded-full bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea] shadow-[0_6px_18px_-4px_rgba(67,83,255,0.45)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          )}

          {TECH_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[category.id] = el
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'relative z-10 cursor-pointer rounded-full border px-5 py-2 text-[13.5px] font-semibold transition-colors duration-300 sm:text-[14px]',
                  isActive
                    ? cn(
                        'border-transparent text-white',
                        !indicator &&
                          'bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea] shadow-[0_6px_18px_-4px_rgba(67,83,255,0.45)]',
                      )
                    : 'border-slate-200/90 bg-transparent text-[#0b1120] hover:border-slate-300 hover:bg-slate-50/70',
                )}
              >
                {category.label}
              </button>
            )
          })}
        </div>

        {/* Tools Grid */}
        <div
          role="tabpanel"
          className="mx-auto mt-10 grid max-w-[920px] grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-5"
        >
          {tools.map((tool, index) => (
            <div
              key={`${activeCategory}-${tool.id}`}
              style={{ transitionDelay: `${index * 45}ms` }}
              className={cn(
                'transition-all duration-500 ease-out',
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
              )}
            >
              <div
                className={cn(
                  'group flex aspect-[1/0.92] flex-col items-center justify-center rounded-2xl border p-4 text-center transition-all duration-300 ease-out hover:-translate-y-1',
                  tool.cardClass,
                )}
              >
                <div className="flex h-13 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105">
                  <ToolLogo tool={tool} />
                </div>
                <span className="mt-2.5 text-[13.5px] font-bold text-[#0b1120] sm:text-[14px]">
                  {tool.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
