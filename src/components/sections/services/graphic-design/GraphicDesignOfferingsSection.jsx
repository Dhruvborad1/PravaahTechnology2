import {
  GRAPHIC_DESIGN_OFFERINGS_CONTENT,
  GRAPHIC_DESIGN_OFFERINGS_ITEMS,
} from '../../../../constants/services'
import { ServiceBuildGridSection } from '../ServiceBuildGridSection'

/**
 * Eight-card grid showcasing graphic design services we provide.
 */
export function GraphicDesignOfferingsSection() {
  return (
    <ServiceBuildGridSection
      title={GRAPHIC_DESIGN_OFFERINGS_CONTENT.title}
      items={GRAPHIC_DESIGN_OFFERINGS_ITEMS}
    />
  )
}
