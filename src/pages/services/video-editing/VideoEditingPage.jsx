import { MainLayout } from '../../../components/layout/MainLayout'
import {
  VideoEditingExpertiseSection,
  VideoEditingHeroSection,
  VideoEditingOfferingsSection,
} from '../../../components/sections/services'

/**
 * Service detail page for Video Editing.
 */
export function VideoEditingPage() {
  return (
    <MainLayout>
      <VideoEditingHeroSection />
      <VideoEditingOfferingsSection />
      <VideoEditingExpertiseSection />
    </MainLayout>
  )
}
