import { FOOTER_CONTENT } from '../../constants/navigation'
import { useNavigation } from '../../hooks/useNavigation'
import { Container } from '../common/Container'
import { Logo } from '../common/Logo'

/**
 * Persistent site footer with gradient top accent bar, navigation columns, and contact info.
 */
export function Footer() {
  const { handleLinkClick } = useNavigation()

  return (
    <footer className="bg-[#0d111d] text-slate-300">
      {/* Top gradient accent line */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#0074ff] via-[#4f46e5] to-[#9333ea]"
      />

      <Container fluid className="pt-14 pb-10 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Logo theme="dark" />
            <p className="mt-5 max-w-[295px] text-[13.5px] leading-[1.7] text-slate-400 sm:text-[14px]">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[14.5px] font-bold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-slate-400">
              {FOOTER_CONTENT.servicesLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(event) => handleLinkClick(event, item.href)}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-[14.5px] font-bold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-slate-400">
              {FOOTER_CONTENT.companyLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(event) => handleLinkClick(event, item.href)}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[14.5px] font-bold text-white">Get in touch</h3>
            <div className="mt-4 space-y-2.5 text-[13.5px] text-slate-400">
              <p>
                <a
                  href={`mailto:${FOOTER_CONTENT.contact.email}`}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {FOOTER_CONTENT.contact.email}
                </a>
              </p>
              {FOOTER_CONTENT.contact.phones.map((phone) => (
                <p key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {phone}
                  </a>
                </p>
              ))}
              <address className="pt-2 not-italic leading-[1.65] text-slate-400">
                {FOOTER_CONTENT.contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 border-t border-slate-800/80 pt-7">
          <p className="text-[13px] text-slate-400">{FOOTER_CONTENT.copyright}</p>
        </div>
      </Container>
    </footer>
  )
}
