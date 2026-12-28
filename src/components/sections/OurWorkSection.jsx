import { OUR_WORK_CONTENT, OUR_WORK_PROJECTS } from '../../constants/work'
import { useInView } from '../../hooks/useInView'
import { useNavigation } from '../../hooks/useNavigation'
import { cn } from '../../utils/cn'
import { Button } from '../common/Button'
import { Container } from '../common/Container'
import { WorkProjectCard } from './work'

/**
 * Three-column portfolio sample showcase ("Our work") with minimalist UI previews.
 */
export function OurWorkSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.15 })
  const { handleLinkClick } = useNavigation()

  return (
    <section
      id="work"
      ref={sectionRef}
      className="border-t border-slate-100 bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container fluid>
        <h2
          className={cn(
            'font-heading text-[1.85rem] font-bold tracking-[-0.02em] text-[#0b1120] transition-all duration-700 ease-out sm:text-[2.25rem] lg:text-[2.5rem]',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          {OUR_WORK_CONTENT.title}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-7 sm:mt-10 md:grid-cols-3 lg:gap-8">
          {OUR_WORK_PROJECTS.map((project, index) => (
            <div
              key={project.id}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={cn(
                'transition-all duration-600 ease-out',
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
              )}
            >
              <WorkProjectCard project={project} />
            </div>
          ))}
        </div>

        <div
          className={cn(
            'mt-9 transition-all duration-700 ease-out sm:mt-10',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          <Button
            as="a"
            href={OUR_WORK_CONTENT.ctaHref}
            onClick={(event) => handleLinkClick(event, OUR_WORK_CONTENT.ctaHref)}
            variant="primary"
            size="md"
          >
            {OUR_WORK_CONTENT.ctaLabel}
          </Button>
        </div>
      </Container>
    </section>
  )
}
