import { HERO_SERVICES_TICKER } from '../../constants/services'
import { SparkleIcon } from '../common/SparkleIcon'

function TickerTrack({ ariaHidden = false }) {
  return (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
      {HERO_SERVICES_TICKER.map((service) => (
        <div key={service} className="flex items-center gap-3 px-6 sm:px-8">
          <SparkleIcon className="text-white/95" />
          <span className="whitespace-nowrap text-[14.5px] font-semibold tracking-[0.01em] text-white sm:text-[15.5px]">
            {service}
          </span>
        </div>
      ))}
    </div>
  )
}

/**
 * Full-width gradient service ribbon with smooth infinite marquee scrolling.
 */
export function ServicesMarquee() {
  return (
    <section
      aria-label="Core services"
      className="w-full overflow-hidden bg-gradient-to-r from-[#0074ff] via-[#4f46e5] to-[#9333ea] py-2.5 sm:py-3 shadow-[0_-2px_16px_rgba(67,83,255,0.14)]"
    >
      <div className="animate-marquee">
        <TickerTrack />
        <TickerTrack ariaHidden />
      </div>
    </section>
  )
}
