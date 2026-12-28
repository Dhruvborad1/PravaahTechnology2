import { MOBILE_APP_BUILD_CONTENT, MOBILE_APP_BUILD_ITEMS } from '../../../../constants/services'
import { ServiceBuildGridSection } from '../ServiceBuildGridSection'

/**
 * Eight-card grid showcasing mobile application types we build.
 */
export function MobileAppBuildSection() {
  return (
    <ServiceBuildGridSection
      title={MOBILE_APP_BUILD_CONTENT.title}
      items={MOBILE_APP_BUILD_ITEMS}
    />
  )
}
