import { VIDEO_EDITING_EXPERTISE_CONTENT } from '../../../../constants/services'
import { ServiceExpertiseSection } from '../ServiceExpertiseSection'

/**
 * Expertise capability pills and back-navigation link for the Video Editing page.
 */
export function VideoEditingExpertiseSection() {
  return (
    <ServiceExpertiseSection
      title={VIDEO_EDITING_EXPERTISE_CONTENT.title}
      items={VIDEO_EDITING_EXPERTISE_CONTENT.items}
      backLink={VIDEO_EDITING_EXPERTISE_CONTENT.backLink}
    />
  )
}
