import { CONTACT_MAP_CONTENT } from '../../../constants/contact'
import { useInView } from '../../../hooks/useInView'
import { cn } from '../../../utils/cn'
import { Container } from '../../common/Container'

/**
 * Embedded Google Map location card ("Find us") with a direct Open in Google Maps link.
 */
export function ContactMapSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.12 })

  return (
    <section
      aria-label="Office location map"
      ref={sectionRef}
      className="bg-white pt-4 pb-16 sm:pt-6 sm:pb-20 lg:pb-24"
    >
      <Container fluid>
        <h2
          className={cn(
            'font-heading text-[1.75rem] font-bold tracking-[-0.02em] text-[#0b1120] transition-all duration-700 ease-out sm:text-[2.1rem] lg:text-[2.35rem]',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          {CONTACT_MAP_CONTENT.title}
        </h2>

        <div
          className={cn(
            'relative mt-6 h-[300px] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all duration-700 ease-out sm:mt-7 sm:h-[360px] lg:h-[400px]',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          {/* Fallback centered link if the embedded map is blocked or unavailable */}
          <div className="absolute inset-0 z-0 flex items-center justify-center bg-white">
            <a
              href={CONTACT_MAP_CONTENT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14.5px] font-semibold text-[#1d70f5] transition-colors duration-200 hover:text-[#0052cc]"
            >
              {CONTACT_MAP_CONTENT.openLabel}
            </a>
          </div>

          <iframe
            title="Pravaah Technologies location on Google Maps"
            src={CONTACT_MAP_CONTENT.embedUrl}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="relative z-10 h-full w-full border-0"
          />

          <a
            href={CONTACT_MAP_CONTENT.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-4 bottom-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-4 py-2 text-[13px] font-semibold text-[#1d70f5] shadow-[0_6px_18px_rgba(15,23,42,0.12)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:text-[#0052cc]"
          >
            <i className="fa-solid fa-location-dot text-[12px]" aria-hidden="true" />
            <span>{CONTACT_MAP_CONTENT.openLabel}</span>
          </a>
        </div>
      </Container>
    </section>
  )
}
