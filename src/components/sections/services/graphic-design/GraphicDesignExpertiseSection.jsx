import { GRAPHIC_DESIGN_EXPERTISE_CONTENT } from '../../../../constants/services'
import { ServiceExpertiseSection } from '../ServiceExpertiseSection'

/**
 * Expertise capability pills and back-navigation link for the Graphic Design page.
 */
export function GraphicDesignExpertiseSection() {
  return (
    <ServiceExpertiseSection
      title={GRAPHIC_DESIGN_EXPERTISE_CONTENT.title}
      items={GRAPHIC_DESIGN_EXPERTISE_CONTENT.items}
      backLink={GRAPHIC_DESIGN_EXPERTISE_CONTENT.backLink}
    />
  )
}
