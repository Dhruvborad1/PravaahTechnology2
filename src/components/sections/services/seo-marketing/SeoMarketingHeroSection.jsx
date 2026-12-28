import { SEO_MARKETING_HERO_CONTENT } from '../../../../constants/services'
import { ServiceDetailHero } from '../ServiceDetailHero'
import { SeoMarketingHeroIllustration } from './SeoMarketingHeroIllustration'

/**
 * Hero section for the SEO and Marketing service detail page.
 */
export function SeoMarketingHeroSection() {
  return (
    <ServiceDetailHero
      id="seo-marketing-hero"
      headlineLines={SEO_MARKETING_HERO_CONTENT.headlineLines}
      description={SEO_MARKETING_HERO_CONTENT.description}
      illustration={<SeoMarketingHeroIllustration />}
    />
  )
}
