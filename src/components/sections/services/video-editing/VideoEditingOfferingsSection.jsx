import {
  VIDEO_EDITING_OFFERINGS_CONTENT,
  VIDEO_EDITING_OFFERINGS_ITEMS,
} from '../../../../constants/services'
import { ServiceBuildGridSection } from '../ServiceBuildGridSection'

/**
 * Eight-card grid showcasing video editing services we provide.
 */
export function VideoEditingOfferingsSection() {
  return (
    <ServiceBuildGridSection
      title={VIDEO_EDITING_OFFERINGS_CONTENT.title}
      items={VIDEO_EDITING_OFFERINGS_ITEMS}
    />
  )
}
