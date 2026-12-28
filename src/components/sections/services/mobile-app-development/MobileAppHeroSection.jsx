import { MOBILE_APP_HERO_CONTENT } from '../../../../constants/services'
import { ServiceDetailHero } from '../ServiceDetailHero'
import { MobileAppHeroIllustration } from './MobileAppHeroIllustration'

/**
 * Hero section for the Mobile App Development service detail page.
 */
export function MobileAppHeroSection() {
  return (
    <ServiceDetailHero
      id="mobile-app-hero"
      headlineLines={MOBILE_APP_HERO_CONTENT.headlineLines}
      description={MOBILE_APP_HERO_CONTENT.description}
      illustration={<MobileAppHeroIllustration />}
    />
  )
}
