import { MainLayout } from '../../components/layout/MainLayout'
import { AboutHeroSection, HowWeWorkSection } from '../../components/sections/about'
import { ProjectCtaSection } from '../../components/sections/ProjectCtaSection'
import { WhyPravaahSection } from '../../components/sections/WhyPravaahSection'

/**
 * About Us page introducing Pravaah Technologies, why clients choose us, how we work, and project CTA.
 */
export function AboutPage() {
  return (
    <MainLayout>
      <AboutHeroSection />
      <WhyPravaahSection />
      <HowWeWorkSection />
      <ProjectCtaSection />
    </MainLayout>
  )
}
