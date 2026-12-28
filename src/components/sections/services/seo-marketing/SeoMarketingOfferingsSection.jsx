import {
  SEO_MARKETING_OFFERINGS_CONTENT,
  SEO_MARKETING_OFFERINGS_ITEMS,
} from '../../../../constants/services'
import { ServiceBuildGridSection } from '../ServiceBuildGridSection'

/**
 * Eight-card grid showcasing SEO and digital marketing services we provide.
 */
export function SeoMarketingOfferingsSection() {
  return (
    <ServiceBuildGridSection
      title={SEO_MARKETING_OFFERINGS_CONTENT.title}
      items={SEO_MARKETING_OFFERINGS_ITEMS}
    />
  )
}
