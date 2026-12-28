import { MainLayout } from '../../../components/layout/MainLayout'
import {
  GraphicDesignExpertiseSection,
  GraphicDesignHeroSection,
  GraphicDesignOfferingsSection,
} from '../../../components/sections/services'

/**
 * Service detail page for Graphic Design.
 */
export function GraphicDesignPage() {
  return (
    <MainLayout>
      <GraphicDesignHeroSection />
      <GraphicDesignOfferingsSection />
      <GraphicDesignExpertiseSection />
    </MainLayout>
  )
}
