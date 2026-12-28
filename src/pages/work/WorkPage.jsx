import { MainLayout } from '../../components/layout/MainLayout'
import { WorkShowcaseSection } from '../../components/sections/work'

/**
 * Portfolio Work page showcasing filterable sample projects across all services.
 */
export function WorkPage() {
  return (
    <MainLayout>
      <WorkShowcaseSection />
    </MainLayout>
  )
}
