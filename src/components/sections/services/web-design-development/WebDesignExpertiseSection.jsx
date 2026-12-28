import { WEB_DESIGN_EXPERTISE_CONTENT } from '../../../../constants/services'
import { ServiceExpertiseSection } from '../ServiceExpertiseSection'

/**
 * Expertise capability pills and back-navigation link for the Web Design and Development page.
 */
export function WebDesignExpertiseSection() {
  return (
    <ServiceExpertiseSection
      title={WEB_DESIGN_EXPERTISE_CONTENT.title}
      items={WEB_DESIGN_EXPERTISE_CONTENT.items}
      backLink={WEB_DESIGN_EXPERTISE_CONTENT.backLink}
    />
  )
}
