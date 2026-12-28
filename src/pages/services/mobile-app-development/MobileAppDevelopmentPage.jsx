import { MainLayout } from '../../../components/layout/MainLayout'
import {
  MobileAppBuildSection,
  MobileAppExpertiseSection,
  MobileAppHeroSection,
} from '../../../components/sections/services'

/**
 * Service detail page for Mobile App Development.
 */
export function MobileAppDevelopmentPage() {
  return (
    <MainLayout>
      <MobileAppHeroSection />
      <MobileAppBuildSection />
      <MobileAppExpertiseSection />
    </MainLayout>
  )
}
