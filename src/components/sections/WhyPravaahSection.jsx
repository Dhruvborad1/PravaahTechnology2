import { WHY_PRAVAAH_CONTENT, WHY_PRAVAAH_ITEMS } from '../../constants/whyPravaah'
import { useInView } from '../../hooks/useInView'
import { cn } from '../../utils/cn'
import { Container } from '../common/Container'

/**
 * Four-card value proposition grid ("Why Pravaah") with subtle blue-lavender gradient borders.
 */
export function WhyPravaahSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.15 })

  return (
    <section
      aria-label="Why choose Pravaah Technologies"
      ref={sectionRef}
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container fluid>
        <div
          className={cn(
            'max-w-2xl transition-all duration-700 ease-out',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          <h2 className="font-heading text-[1.85rem] font-bold tracking-[-0.02em] text-[#0b1120] sm:text-[2.25rem] lg:text-[2.5rem]">
            {WHY_PRAVAAH_CONTENT.title}
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-500 sm:text-[15.5px]">
            {WHY_PRAVAAH_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_PRAVAAH_ITEMS.map((item, index) => (
            <div
              key={item.id}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={cn(
                'transition-all duration-600 ease-out',
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
              )}
            >
              {/* Soft ice-blue to lavender gradient border frame */}
              <div className="group h-full rounded-2xl bg-gradient-to-br from-[#dbeafe] via-[#e2e8ff] to-[#ebd9ff] p-[1px] shadow-[0_12px_32px_rgba(99,102,241,0.06)] transition-all duration-400 ease-out hover:-translate-y-1.5 hover:from-[#93c5fd] hover:via-[#a5b4fc] hover:to-[#d8b4fe] hover:shadow-[0_18px_38px_-10px_rgba(67,83,255,0.18)]">
                <article className="flex h-full flex-col rounded-[15px] bg-white p-7 sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eef4ff] text-[#1d70f5] transition-all duration-400 ease-out group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-[#0070f3] group-hover:to-[#9333ea] group-hover:text-white group-hover:shadow-[0_8px_18px_-4px_rgba(67,83,255,0.4)]">
                    <i className={`${item.iconClass} text-[18px]`} aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-heading text-[16.5px] font-bold tracking-[-0.01em] text-[#0b1120] transition-colors duration-400 group-hover:text-[#0052cc] sm:text-[17.5px]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.6] text-slate-500 sm:text-[14.5px]">
                    {item.description}
                  </p>
                </article>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
