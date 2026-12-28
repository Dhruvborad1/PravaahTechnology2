import { WEB_DESIGN_HERO_CONTENT } from '../../../../constants/services'
import { BrowserHeroIllustration } from '../../../common/BrowserHeroIllustration'
import { ServiceDetailHero } from '../ServiceDetailHero'

/**
 * Hero section for the Web Design and Development service detail page.
 */
export function WebDesignHeroSection() {
  return (
    <ServiceDetailHero
      id="web-design-hero"
      headlineLines={WEB_DESIGN_HERO_CONTENT.headlineLines}
      description={WEB_DESIGN_HERO_CONTENT.description}
      illustration={<BrowserHeroIllustration />}
    />
  )
}
