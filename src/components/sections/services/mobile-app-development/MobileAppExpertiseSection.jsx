import { MOBILE_APP_EXPERTISE_CONTENT } from '../../../../constants/services'
import { ServiceExpertiseSection } from '../ServiceExpertiseSection'

/**
 * Expertise capability pills and back-navigation link for the Mobile App Development page.
 */
export function MobileAppExpertiseSection() {
  return (
    <ServiceExpertiseSection
      title={MOBILE_APP_EXPERTISE_CONTENT.title}
      items={MOBILE_APP_EXPERTISE_CONTENT.items}
      backLink={MOBILE_APP_EXPERTISE_CONTENT.backLink}
    />
  )
}
