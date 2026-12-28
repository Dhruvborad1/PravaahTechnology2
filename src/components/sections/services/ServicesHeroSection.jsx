import { SERVICES_PAGE_CONTENT, WHAT_WE_DO_SERVICES } from '../../../constants/services'
import { useInView } from '../../../hooks/useInView'
import { useNavigation } from '../../../hooks/useNavigation'
import { cn } from '../../../utils/cn'
import { Container } from '../../common/Container'

/**
 * Primary Services overview section displaying all service offerings in a 3-column grid.
 */
export function ServicesHeroSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.12 })
  const { handleLinkClick } = useNavigation()

  return (
    <section
      id="services-hero"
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
            {SERVICES_PAGE_CONTENT.title}
          </h1>
          <p className="mt-3.5 text-[15px] leading-relaxed text-slate-500 sm:text-[16px]">
            {SERVICES_PAGE_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {WHAT_WE_DO_SERVICES.map((service, index) => (
            <div
              key={service.id}
              style={{ transitionDelay: `${index * 80}ms` }}
              className={cn(
                'transition-all duration-600 ease-out',
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
              )}
            >
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all duration-400 ease-out hover:-translate-y-1.5 hover:border-blue-300/80 hover:shadow-[0_18px_38px_-10px_rgba(29,112,245,0.18)] sm:p-8">
                {/* Top brand gradient accent line revealed smoothly on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0074ff] via-[#4f46e5] to-[#9333ea] transition-transform duration-400 ease-out group-hover:scale-x-100"
                />

                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef4ff] text-[#1d70f5] transition-all duration-400 ease-out group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#0070f3] group-hover:to-[#9333ea] group-hover:text-white group-hover:shadow-[0_8px_18px_-4px_rgba(67,83,255,0.45)]">
                    <i className={`${service.iconClass} text-[18px]`} aria-hidden="true" />
                  </div>

                  <h2 className="mt-6 font-heading text-[17px] font-bold tracking-[-0.01em] text-[#0b1120] transition-colors duration-400 group-hover:text-[#0052cc] sm:text-[18px]">
                    {service.title}
                  </h2>

                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-slate-500">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5">
                  <a
                    href={service.href}
                    onClick={(event) => handleLinkClick(event, service.href)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1d70f5] transition-colors duration-400 hover:text-[#0052cc] after:absolute after:inset-0 after:content-['']"
                  >
                    <span>{service.ctaLabel}</span>
                    <i
                      className="fa-solid fa-arrow-right text-[12px] opacity-0 -translate-x-1 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
