import { BRAND, CTA_LINK, FOOTER_CONTENT, NAV_LINKS } from '../../constants/navigation'
import { cn } from '../../utils/cn'
import { Button } from '../common/Button'

const NAV_ICONS = {
  home: 'fa-solid fa-house',
  about: 'fa-regular fa-compass',
  services: 'fa-solid fa-layer-group',
  work: 'fa-solid fa-briefcase',
}

/**
 * Floating glassmorphic mobile navigation drawer with staggered item entrance and backdrop blur.
 */
export function MobileMenuDrawer({ isOpen, activeId, onLinkClick, onClose }) {
  const primaryPhone = FOOTER_CONTENT.contact.phones[0]

  return (
    <div
      aria-hidden={!isOpen}
      className={cn(
        'fixed inset-x-0 top-16 bottom-0 z-30 md:hidden transition-all duration-350 ease-out',
        isOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible',
      )}
    >
      {/* Dimmed frosted backdrop */}
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        aria-label="Close navigation menu"
        onClick={onClose}
        className={cn(
          'absolute inset-0 h-full w-full bg-[#0b1120]/25 backdrop-blur-[4px] transition-opacity duration-350 ease-out',
          isOpen ? 'opacity-100' : 'opacity-0',
        )}
      />

      {/* Floating glass card container */}
      <div
        className={cn(
          'relative mx-4 mt-3 overflow-hidden rounded-3xl border border-white/80 bg-white/95 shadow-[0_24px_60px_-14px_rgba(15,23,42,0.24),0_0_0_1px_rgba(99,102,241,0.08)] backdrop-blur-xl transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isOpen
            ? 'translate-y-0 scale-100 opacity-100'
            : '-translate-y-4 scale-[0.96] opacity-0',
        )}
      >
        {/* Top brand gradient accent line */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea]"
        />

        {/* Subtle ambient corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none -top-12 -right-12 absolute h-36 w-36 rounded-full bg-gradient-to-br from-[#0074ff]/15 via-[#4353ff]/12 to-[#9333ea]/18 blur-2xl"
        />

        <div className="relative p-4">
          <p className="px-2 pb-2 text-[11px] font-bold tracking-[0.14em] text-slate-400 uppercase">
            {BRAND.fullName}
          </p>

          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link, index) => {
              const isActive = activeId === link.id
              const iconClass = NAV_ICONS[link.id] ?? 'fa-solid fa-circle-dot'

              return (
                <li
                  key={link.id}
                  style={{ transitionDelay: isOpen ? `${70 + index * 55}ms` : '0ms' }}
                  className={cn(
                    'transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0',
                  )}
                >
                  <a
                    href={link.href}
                    tabIndex={isOpen ? 0 : -1}
                    onClick={(event) => onLinkClick(event, link.href, onClose)}
                    className={cn(
                      'group flex items-center justify-between rounded-2xl border px-3.5 py-3 transition-all duration-200 active:scale-[0.98]',
                      isActive
                        ? 'border-blue-200/80 bg-gradient-to-r from-[#eef4ff] via-[#f1f0ff] to-[#f8f0ff] shadow-[0_6px_18px_-8px_rgba(67,83,255,0.28)]'
                        : 'border-transparent bg-transparent hover:border-slate-200/70 hover:bg-slate-50/90',
                    )}
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          'flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300',
                          isActive
                            ? 'bg-gradient-to-br from-[#0074ff] via-[#4353ff] to-[#9333ea] text-white shadow-[0_6px_14px_-4px_rgba(67,83,255,0.5)]'
                            : 'bg-[#eef4ff] text-[#1d70f5] group-hover:scale-105 group-hover:bg-blue-100/80',
                        )}
                      >
                        <i className={`${iconClass} text-[14px]`} aria-hidden="true" />
                      </span>

                      <span
                        className={cn(
                          'font-heading text-[15.5px] transition-colors',
                          isActive
                            ? 'font-bold text-[#1d70f5]'
                            : 'font-semibold text-[#0b1120] group-hover:text-[#1d70f5]',
                        )}
                      >
                        {link.label}
                      </span>
                    </span>

                    <span className="flex items-center gap-2">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-gradient-to-r from-[#0074ff] to-[#9333ea] ring-4 ring-blue-500/15"
                        />
                      )}
                      <i
                        className={cn(
                          'fa-solid fa-chevron-right text-[11px] transition-transform duration-200 group-hover:translate-x-0.5',
                          isActive ? 'text-[#1d70f5]' : 'text-slate-400',
                        )}
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* CTA & Quick Contact Footer */}
          <div
            style={{ transitionDelay: isOpen ? '290ms' : '0ms' }}
            className={cn(
              'mt-4 border-t border-slate-100 pt-4 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]',
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
            )}
          >
            <Button
              as="a"
              href={CTA_LINK.href}
              tabIndex={isOpen ? 0 : -1}
              size="md"
              variant="primary"
              onClick={(event) => onLinkClick(event, CTA_LINK.href, onClose)}
              className="w-full gap-2 py-3 text-[14.5px]"
            >
              <span>{CTA_LINK.label}</span>
              <i className="fa-solid fa-arrow-right text-[12px]" aria-hidden="true" />
            </Button>

            <div className="mt-3 flex items-center justify-between px-1 text-[12px] font-medium text-slate-500">
              <a
                href={`tel:${primaryPhone.replace(/\s+/g, '')}`}
                tabIndex={isOpen ? 0 : -1}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1d70f5]"
              >
                <i className="fa-solid fa-phone text-[11px] text-[#1d70f5]" aria-hidden="true" />
                <span>{primaryPhone}</span>
              </a>
              <a
                href={`mailto:${FOOTER_CONTENT.contact.email}`}
                tabIndex={isOpen ? 0 : -1}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1d70f5]"
              >
                <i className="fa-regular fa-envelope text-[11px] text-[#1d70f5]" aria-hidden="true" />
                <span>Email us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
