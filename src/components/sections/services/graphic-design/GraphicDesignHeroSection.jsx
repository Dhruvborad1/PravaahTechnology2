import { GRAPHIC_DESIGN_HERO_CONTENT } from '../../../../constants/services'
import { ServiceDetailHero } from '../ServiceDetailHero'
import { GraphicDesignHeroIllustration } from './GraphicDesignHeroIllustration'

/**
 * Hero section for the Graphic Design service detail page.
 */
export function GraphicDesignHeroSection() {
  return (
    <ServiceDetailHero
      id="graphic-design-hero"
      headlineLines={GRAPHIC_DESIGN_HERO_CONTENT.headlineLines}
      description={GRAPHIC_DESIGN_HERO_CONTENT.description}
      illustration={<GraphicDesignHeroIllustration />}
    />
  )
}
