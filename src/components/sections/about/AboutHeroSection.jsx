import { ABOUT_HERO_CONTENT } from '../../../constants/about'
import { Container } from '../../common/Container'
import { AboutHeroIllustration } from './AboutHeroIllustration'

/**
 * Hero section for the About Us page featuring company introduction and vector UI illustration.
 */
export function AboutHeroSection() {
  return (
    <section
      id="about-hero"
      className="relative flex min-h-[62vh] w-full items-center bg-white pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-18"
    >
      <Container fluid>
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <h1 className="font-heading text-[2.35rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0b1120] sm:text-[2.95rem] lg:text-[3.4rem]">
              {ABOUT_HERO_CONTENT.title}
            </h1>

            <p className="mt-5 max-w-[565px] text-[15px] leading-[1.7] text-slate-600 sm:text-[16px] lg:text-[17px]">
              {ABOUT_HERO_CONTENT.description}
            </p>
          </div>

          {/* Right Vector Illustration */}
          <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
            <AboutHeroIllustration />
          </div>
        </div>
      </Container>
    </section>
  )
}
