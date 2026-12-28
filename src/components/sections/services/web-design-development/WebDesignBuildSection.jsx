import { WEB_DESIGN_BUILD_CONTENT, WEB_DESIGN_BUILD_ITEMS } from '../../../../constants/services'
import { ServiceBuildGridSection } from '../ServiceBuildGridSection'

/**
 * Nine-card grid showcasing website and web application types we build.
 */
export function WebDesignBuildSection() {
  return (
    <ServiceBuildGridSection
      title={WEB_DESIGN_BUILD_CONTENT.title}
      items={WEB_DESIGN_BUILD_ITEMS}
    />
  )
}
