import { MainLayout } from '../../../components/layout/MainLayout'
import {
  SeoMarketingExpertiseSection,
  SeoMarketingHeroSection,
  SeoMarketingOfferingsSection,
} from '../../../components/sections/services'

/**
 * Service detail page for SEO and Marketing.
 */
export function SeoMarketingPage() {
  return (
    <MainLayout>
      <SeoMarketingHeroSection />
      <SeoMarketingOfferingsSection />
      <SeoMarketingExpertiseSection />
    </MainLayout>
  )
}
