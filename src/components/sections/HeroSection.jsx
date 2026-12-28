import { HERO_CONTENT } from '../../constants/services'
import { useNavigation } from '../../hooks/useNavigation'
import { BrandWaveArtwork } from '../common/BrandWaveArtwork'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

/**
 * Above-the-fold hero section matching the Pravaah Technologies brand aesthetic.
 */
export function HeroSection() {
  const { handleLinkClick } = useNavigation()

  return (
    <section
      id="home"
      className="relative flex w-full flex-1 items-center overflow-hidden pt-20 pb-5 sm:pt-24 sm:pb-7 lg:pt-[84px] lg:pb-6"
    >
      <Container fluid>
        <div className="grid w-full grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy & CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-heading text-[2.25rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0b1120] sm:text-[3rem] lg:text-[clamp(2.75rem,4.4vw,4.25rem)]">
              {HERO_CONTENT.headlineLines.map((line, index) => (
                <span key={line} className="block">
                  {line}
                  {index < HERO_CONTENT.headlineLines.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h1>

            <p className="mt-4 max-w-[540px] text-[15px] leading-[1.6] text-slate-600 sm:text-[16px] lg:text-[17.5px]">
              {HERO_CONTENT.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
              <Button
                as="a"
                href={HERO_CONTENT.primaryCta.href}
                onClick={(event) => handleLinkClick(event, HERO_CONTENT.primaryCta.href)}
                variant="primary"
                size="md"
              >
                {HERO_CONTENT.primaryCta.label}
              </Button>
              <Button as="a" href={HERO_CONTENT.secondaryCta.href} variant="secondary" size="md">
                {HERO_CONTENT.secondaryCta.label}
              </Button>
            </div>
          </div>

          {/* Right Brand Wave Visual */}
          <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
            <BrandWaveArtwork className="pointer-events-none relative z-10 w-[92%] max-w-[440px] select-none drop-shadow-[0_12px_28px_rgba(37,99,235,0.08)] sm:w-[82%] sm:max-w-[520px] lg:w-full lg:max-w-[660px] xl:max-w-[740px] 2xl:max-w-[820px]" />
          </div>
        </div>
      </Container>
    </section>
  )
}
