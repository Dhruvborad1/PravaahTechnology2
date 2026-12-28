import { MainLayout } from '../../../components/layout/MainLayout'
import {
  WebDesignBuildSection,
  WebDesignExpertiseSection,
  WebDesignHeroSection,
} from '../../../components/sections/services'

/**
 * Service detail page for Web Design and Development.
 */
export function WebDesignDevelopmentPage() {
  return (
    <MainLayout>
      <WebDesignHeroSection />
      <WebDesignBuildSection />
      <WebDesignExpertiseSection />
    </MainLayout>
  )
}
