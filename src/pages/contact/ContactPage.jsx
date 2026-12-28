import { MainLayout } from '../../components/layout/MainLayout'
import { ContactMapSection, ContactSection } from '../../components/sections/contact'
import { ProjectCtaSection } from '../../components/sections/ProjectCtaSection'

/**
 * Contact Us page with company details, inquiry form, Find us Google Map, and project CTA.
 */
export function ContactPage() {
  return (
    <MainLayout>
      <ContactSection />
      <ContactMapSection />
      <ProjectCtaSection />
    </MainLayout>
  )
}
