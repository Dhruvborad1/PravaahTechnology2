import { SEO_MARKETING_EXPERTISE_CONTENT } from '../../../../constants/services'
import { ServiceExpertiseSection } from '../ServiceExpertiseSection'

/**
 * Expertise capability pills and back-navigation link for the SEO and Marketing page.
 */
export function SeoMarketingExpertiseSection() {
  return (
    <ServiceExpertiseSection
      title={SEO_MARKETING_EXPERTISE_CONTENT.title}
      items={SEO_MARKETING_EXPERTISE_CONTENT.items}
      backLink={SEO_MARKETING_EXPERTISE_CONTENT.backLink}
    />
  )
}
