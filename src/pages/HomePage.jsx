import { MainLayout } from '../components/layout/MainLayout'
import { HeroSection } from '../components/sections/HeroSection'
import { OurWorkSection } from '../components/sections/OurWorkSection'
import { ProcessSection } from '../components/sections/ProcessSection'
import { ProjectCtaSection } from '../components/sections/ProjectCtaSection'
import { ServicesMarquee } from '../components/sections/ServicesMarquee'
import { StatsSection } from '../components/sections/StatsSection'
import { TechStackSection } from '../components/sections/TechStackSection'
import { WaveDivider } from '../components/sections/WaveDivider'
import { WhatWeDoSection } from '../components/sections/WhatWeDoSection'
import { WhyPravaahSection } from '../components/sections/WhyPravaahSection'

/**
 * Primary landing page assembling the hero, service ribbon, process, services grid, tech stack, work showcase, stats, value propositions, and CTA.
 */
export function HomePage() {
  return (
    <MainLayout>
      <div className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_80%_25%,rgba(219,234,254,0.78),transparent_52%),radial-gradient(circle_at_18%_22%,rgba(224,242,254,0.45),transparent_50%),radial-gradient(circle_at_82%_78%,rgba(233,213,255,0.62),transparent_55%),linear-gradient(135deg,#f8fbff_0%,#f3f7ff_48%,#f6f0ff_100%)]">
        <HeroSection />
        <div className="shrink-0">
          <WaveDivider />
          <ServicesMarquee />
        </div>
      </div>

      <ProcessSection />
      <WhatWeDoSection />
      <TechStackSection />
      <OurWorkSection />
      <StatsSection />
      <WhyPravaahSection />
      <ProjectCtaSection />
    </MainLayout>
  )
}
