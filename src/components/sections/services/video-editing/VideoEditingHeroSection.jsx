import { VIDEO_EDITING_HERO_CONTENT } from '../../../../constants/services'
import { ServiceDetailHero } from '../ServiceDetailHero'
import { VideoEditingHeroIllustration } from './VideoEditingHeroIllustration'

/**
 * Hero section for the Video Editing service detail page.
 */
export function VideoEditingHeroSection() {
  return (
    <ServiceDetailHero
      id="video-editing-hero"
      headlineLines={VIDEO_EDITING_HERO_CONTENT.headlineLines}
      description={VIDEO_EDITING_HERO_CONTENT.description}
      illustration={<VideoEditingHeroIllustration />}
    />
  )
}
