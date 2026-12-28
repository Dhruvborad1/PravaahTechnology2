import { useInView } from '../../../hooks/useInView'
import { useNavigation } from '../../../hooks/useNavigation'
import { cn } from '../../../utils/cn'
import { Container } from '../../common/Container'

/**
 * Shared expertise capability pills and back-navigation link for service detail pages.
 */
export function ServiceExpertiseSection({ title, items, backLink }) {
  const [sectionRef, isInView] = useInView({ threshold: 0.15 })
  const { handleLinkClick } = useNavigation()

  return (
    <section
      aria-label={title}
      ref={sectionRef}
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container fluid>
        <h2
          className={cn(
            'font-heading text-[1.85rem] font-bold tracking-[-0.02em] text-[#0b1120] transition-all duration-700 ease-out sm:text-[2.25rem] lg:text-[2.5rem]',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          {title}
        </h2>

        <ul className="mt-7 flex flex-wrap gap-3.5 sm:mt-8 sm:gap-4">
          {items.map((item, index) => (
            <li
              key={item}
              style={{ transitionDelay: `${index * 60}ms` }}
              className={cn(
                'transition-all duration-500 ease-out',
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
              )}
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#e3eaf7] bg-[#f3f6fc] px-5 py-3 text-[14px] font-semibold text-[#0b1120] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-[#eaf1ff] hover:shadow-[0_6px_16px_-4px_rgba(29,112,245,0.14)] sm:text-[14.5px]">
                <i className="fa-solid fa-check text-[13px] text-[#1d70f5]" aria-hidden="true" />
                <span>{item}</span>
              </div>
            </li>
          ))}
        </ul>

        <div
          className={cn(
            'mt-9 transition-all duration-700 ease-out sm:mt-10',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
          )}
        >
          <a
            href={backLink.href}
            onClick={(event) => handleLinkClick(event, backLink.href)}
            className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#1d70f5] transition-colors duration-200 hover:text-[#0052cc]"
          >
            <span>{backLink.label}</span>
          </a>
        </div>
      </Container>
    </section>
  )
}
