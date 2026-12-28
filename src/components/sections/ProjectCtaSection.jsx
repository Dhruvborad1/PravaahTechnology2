import { PROJECT_CTA_CONTENT } from '../../constants/cta'
import { useInView } from '../../hooks/useInView'
import { useNavigation } from '../../hooks/useNavigation'
import { cn } from '../../utils/cn'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

/**
 * Full-width gradient call-to-action banner ("Have a project in mind?").
 */
export function ProjectCtaSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.2 })
  const { handleLinkClick } = useNavigation()

  return (
    <section id="contact" ref={sectionRef} className="bg-white py-12 sm:py-16 lg:py-20">
      <Container fluid>
        <div
          className={cn(
            'relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#0074ff] via-[#4f46e5] to-[#9333ea] px-6 py-14 text-center shadow-[0_18px_40px_-14px_rgba(67,83,255,0.4)] transition-all duration-700 ease-out sm:px-12 sm:py-16 lg:py-20',
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
        >
          <h2 className="font-heading text-[1.75rem] font-bold tracking-[-0.02em] text-white sm:text-[2.25rem] lg:text-[2.5rem]">
            {PROJECT_CTA_CONTENT.title}
          </h2>

          <div className="mt-6 sm:mt-7">
            <Button
              as="a"
              href={PROJECT_CTA_CONTENT.buttonHref}
              onClick={(event) => handleLinkClick(event, PROJECT_CTA_CONTENT.buttonHref)}
              variant="secondary"
              size="md"
              className="border-transparent bg-white px-7 py-3 text-[14px] font-bold text-[#0b1120] shadow-[0_6px_18px_rgba(15,23,42,0.12)] hover:border-transparent hover:bg-slate-50 hover:shadow-[0_10px_24px_rgba(15,23,42,0.18)]"
            >
              {PROJECT_CTA_CONTENT.buttonLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
