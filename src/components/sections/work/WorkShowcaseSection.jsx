import { useState } from 'react'
import {
  WORK_FILTER_CATEGORIES,
  WORK_PAGE_CONTENT,
  WORK_PAGE_PROJECTS,
} from '../../../constants/work'
import { useInView } from '../../../hooks/useInView'
import { cn } from '../../../utils/cn'
import { Container } from '../../common/Container'
import { FilterTabBar } from '../../common/FilterTabBar'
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

        {/* Category Filter Pills with Sliding Gradient Indicator */}
        <FilterTabBar
          items={WORK_FILTER_CATEGORIES}
          activeId={activeFilter}
          onChange={setActiveFilter}
          ariaLabel="Filter projects by service"
          isInView={isInView}
          className="mt-7 sm:mt-8"
        />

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
