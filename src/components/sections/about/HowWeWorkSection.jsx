import { HOW_WE_WORK_CONTENT, HOW_WE_WORK_STEPS } from '../../../constants/about'
import { useInView } from '../../../hooks/useInView'
import { cn } from '../../../utils/cn'
import { Container } from '../../common/Container'

/**
 * Four-step workflow overview ("How we work") for the About Us page.
 */
export function HowWeWorkSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.18 })

  return (
    <section aria-label="How we work" ref={sectionRef} className="bg-white py-16 sm:py-20 lg:py-24">
      <Container fluid>
        <h2
          className={cn(
            'font-heading text-[1.85rem] font-bold tracking-[-0.02em] text-[#0b1120] transition-all duration-700 ease-out sm:text-[2.25rem] lg:text-[2.5rem]',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          {HOW_WE_WORK_CONTENT.title}
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:mt-12 sm:gap-6 lg:grid-cols-4 lg:gap-7">
          {HOW_WE_WORK_STEPS.map((step, index) => (
            <div
              key={step.number}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={cn(
                'transition-all duration-600 ease-out',
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
              )}
            >
              <div className="group relative h-full rounded-2xl p-[1.5px] transition-all duration-350 ease-out hover:-translate-y-2 hover:shadow-[0_20px_42px_-12px_rgba(67,83,255,0.22)]">
                {/* Full gradient border that expands smoothly from the top border on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-[#0074ff] via-[#4f46e5] to-[#9333ea] transition-[clip-path] duration-400 ease-out [clip-path:inset(0_0_100%_0)] group-hover:[clip-path:inset(0_0_0_0)]"
                />

                {/* Top gradient line visible at rest and seamlessly merged on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] rounded-full bg-gradient-to-r from-[#0074ff] via-[#4f46e5] to-[#9333ea] transition-opacity duration-300 ease-out group-hover:opacity-0"
                />

                <article className="relative z-10 flex h-full flex-col rounded-[14.5px] bg-white px-3.5 pt-5 pb-5 sm:px-6 sm:pt-7 sm:pb-7">
                  <span className="inline-block w-fit origin-left font-heading text-[1.45rem] font-extrabold leading-none tracking-[-0.02em] text-[#0066ff] transition-transform duration-350 ease-out group-hover:scale-105 sm:text-[1.85rem]">
                    {step.number}
                  </span>

                  <h3 className="mt-2.5 font-heading text-[15px] font-bold tracking-[-0.01em] text-[#0b1120] transition-colors duration-300 group-hover:text-[#0052cc] sm:mt-3 sm:text-[17.5px]">
                    {step.title}
                  </h3>

                  <p className="mt-1.5 text-[13px] leading-[1.55] text-slate-500 sm:mt-2 sm:text-[14.5px] sm:leading-[1.6]">
                    {step.description}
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
