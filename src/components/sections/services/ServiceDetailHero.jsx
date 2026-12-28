import { Container } from '../../common/Container'

/**
 * Shared two-column hero layout for individual service detail pages.
 */
export function ServiceDetailHero({ id, headlineLines, description, illustration }) {
  return (
    <section
      id={id}
      className="relative flex min-h-[68vh] w-full items-center bg-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <Container fluid>
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <h1 className="font-heading text-[2.35rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0b1120] sm:text-[2.95rem] lg:text-[3.4rem]">
              {headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-5 max-w-[545px] text-[15px] leading-[1.7] text-slate-600 sm:text-[16px] lg:text-[17px]">
              {description}
            </p>
          </div>

          {/* Right Illustration */}
          <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
            {illustration}
          </div>
        </div>
      </Container>
    </section>
  )
}
