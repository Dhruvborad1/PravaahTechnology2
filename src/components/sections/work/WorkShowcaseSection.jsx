import { useState } from 'react'
import {
  WORK_FILTER_CATEGORIES,
  WORK_PAGE_CONTENT,
  WORK_PAGE_PROJECTS,
} from '../../../constants/work'
import { useInView } from '../../../hooks/useInView'
import { cn } from '../../../utils/cn'
import { Container } from '../../common/Container'
import { WorkProjectCard } from './WorkProjectCard'

/**
 * Filterable portfolio grid showcasing sample work across Web, Mobile, SEO, Design, and Video.
 */
export function WorkShowcaseSection() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [sectionRef, isInView] = useInView({ threshold: 0.08 })

  const visibleProjects =
    activeFilter === 'all'
      ? WORK_PAGE_PROJECTS
      : WORK_PAGE_PROJECTS.filter((project) => project.filterKey === activeFilter)

  return (
    <section
      id="work-showcase"
      ref={sectionRef}
      className="bg-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <Container fluid>
        <div
          className={cn(
            'max-w-2xl transition-all duration-700 ease-out',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          <h1 className="font-heading text-[2.35rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0b1120] sm:text-[2.95rem] lg:text-[3.4rem]">
            {WORK_PAGE_CONTENT.title}
          </h1>
          <p className="mt-3.5 text-[15px] leading-relaxed text-slate-500 sm:text-[16px]">
            {WORK_PAGE_CONTENT.subtitle}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by service"
          className={cn(
            'mt-7 flex flex-wrap items-center gap-2.5 transition-all duration-700 ease-out sm:mt-8 sm:gap-3',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
          )}
        >
          {WORK_FILTER_CATEGORIES.map((category) => {
            const isSelected = activeFilter === category.id
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(category.id)}
                className={cn(
                  'cursor-pointer rounded-full px-5 py-2 text-[13.5px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600',
                  isSelected
                    ? 'bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea] text-white shadow-[0_8px_20px_-6px_rgba(67,83,255,0.45)]'
                    : 'border border-slate-200/90 bg-white text-[#0b1120] hover:border-blue-200 hover:text-[#1d70f5]',
                )}
              >
                {category.label}
              </button>
            )
          })}
        </div>

        {/* Filtered Projects Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 md:grid-cols-3 lg:gap-8">
          {visibleProjects.map((project, index) => (
            <div
              key={project.id}
              style={{ transitionDelay: `${Math.min(index, 5) * 50}ms` }}
              className={cn(
                'transition-all duration-500 ease-out',
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
              )}
            >
              <WorkProjectCard project={project} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
