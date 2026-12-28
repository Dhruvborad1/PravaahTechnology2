import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { CONTACT_PAGE_CONTENT } from '../../../constants/contact'
import { useInView } from '../../../hooks/useInView'
import { cn } from '../../../utils/cn'
import { Button } from '../../common/Button'
import { Container } from '../../common/Container'

const FIELD_CLASS =
  'mt-2 w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-[14.5px] text-[#0b1120] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-200 placeholder:text-slate-400 focus:border-[#1d70f5] focus:outline-none focus:ring-2 focus:ring-[#1d70f5]/15'

const INITIAL_FORM_STATE = {
  name: '',
  phone: '',
  service: CONTACT_PAGE_CONTENT.form.defaultService,
  details: '',
}

/**
 * Contact Us page section with company contact details and an EmailJS inquiry form.
 */
export function ContactSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.1 })
  const [formData, setFormData] = useState(INITIAL_FORM_STATE)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }))
    if (submitStatus) {
      setSubmitStatus(null)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()

    console.log('ENV CHECK:', {
      hasServiceId: Boolean(serviceId),
      hasTemplateId: Boolean(templateId),
      hasPublicKey: Boolean(publicKey),
      publicKeyPreview: publicKey ? `${publicKey.slice(0, 4)}...` : 'MISSING',
    })

    if (!serviceId || !templateId || !publicKey) {
      setSubmitStatus({
        type: 'error',
        message: 'Email service configuration is missing. Please check your .env file.',
      })
      return
    }

    const name = formData.name.trim()
    const phone = formData.phone.trim()
    const details = formData.details.trim()

    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: CONTACT_PAGE_CONTENT.email,
          from_name: name || 'Anonymous',
          phone: phone || '-',
          service: formData.service,
          message: details || '-',
          subject: `Project inquiry: ${formData.service}${name ? ` - ${name}` : ''}`,
        },
        { publicKey },
      )

      setFormData(INITIAL_FORM_STATE)
      setSubmitStatus({
        type: 'success',
        message: 'Your inquiry has been sent successfully. We will contact you soon.',
      })
    } catch (error) {
      console.error('EmailJS submission failed:', error)
      const status = error?.status ? `HTTP ${error.status}` : 'Error'
      const detailsMessage = error?.text || error?.message || 'Unknown EmailJS error'
      setSubmitStatus({
        type: 'error',
        message: `Could not send your inquiry (${status}: ${detailsMessage}). Please try again or email us directly.`,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact-page"
      ref={sectionRef}
      className="bg-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <Container fluid>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Contact Information */}
          <div
            className={cn(
              'lg:col-span-5 transition-all duration-700 ease-out',
              isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
            )}
          >
            <h1 className="font-heading text-[2.35rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0b1120] sm:text-[2.95rem] lg:text-[3.4rem]">
              {CONTACT_PAGE_CONTENT.title}
            </h1>

            <div className="mt-5 space-y-2 text-[15px] leading-[1.6] text-slate-600 sm:text-[15.5px]">
              <p>
                <a
                  href={`mailto:${CONTACT_PAGE_CONTENT.email}`}
                  className="transition-colors duration-200 hover:text-[#1d70f5]"
                >
                  {CONTACT_PAGE_CONTENT.email}
                </a>
              </p>

              {CONTACT_PAGE_CONTENT.phones.map((phone) => (
                <p key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="transition-colors duration-200 hover:text-[#1d70f5]"
                  >
                    {phone}
                  </a>
                </p>
              ))}
            </div>

            <address className="mt-7 not-italic text-[15px] leading-[1.7] text-slate-600 sm:text-[15.5px]">
              {CONTACT_PAGE_CONTENT.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          {/* Right Inquiry Form */}
          <div
            className={cn(
              'lg:col-span-7 transition-all duration-700 ease-out delay-100',
              isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
            )}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[13.5px] font-bold text-[#0b1120]"
                >
                  {CONTACT_PAGE_CONTENT.form.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange('name')}
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-[13.5px] font-bold text-[#0b1120]"
                >
                  {CONTACT_PAGE_CONTENT.form.phoneLabel}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange('phone')}
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-[13.5px] font-bold text-[#0b1120]"
                >
                  {CONTACT_PAGE_CONTENT.form.serviceLabel}
                </label>
                <div className="relative">
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={handleChange('service')}
                    className={cn(FIELD_CLASS, 'cursor-pointer appearance-none pr-10 font-semibold')}
                  >
                    {CONTACT_PAGE_CONTENT.form.serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <i
                    className="fa-solid fa-chevron-down pointer-events-none absolute top-[55%] right-4 -translate-y-1/2 text-[11px] text-[#0b1120]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-details"
                  className="block text-[13.5px] font-bold text-[#0b1120]"
                >
                  {CONTACT_PAGE_CONTENT.form.detailsLabel}
                </label>
                <textarea
                  id="contact-details"
                  rows={5}
                  required
                  value={formData.details}
                  onChange={handleChange('details')}
                  className={cn(FIELD_CLASS, 'min-h-[140px] resize-y')}
                />
              </div>

              {submitStatus && (
                <p
                  role="status"
                  className={cn(
                    'rounded-xl border px-4 py-3 text-[13.5px] font-medium',
                    submitStatus.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      : 'border-rose-200 bg-rose-50 text-rose-700',
                  )}
                >
                  {submitStatus.message}
                </p>
              )}

              <div className="pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={isSubmitting}
                  className="w-full py-3.5 text-[14.5px] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Sending...' : CONTACT_PAGE_CONTENT.form.submitLabel}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}
