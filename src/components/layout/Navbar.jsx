import { CTA_LINK, NAV_LINKS } from '../../constants/navigation'
import { useMobileMenu } from '../../hooks/useMobileMenu'
import { useNavigation } from '../../hooks/useNavigation'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../utils/cn'
import { Button } from '../common/Button'
import { Container } from '../common/Container'
import { Logo } from '../common/Logo'
import { MobileMenuDrawer } from './MobileMenuDrawer'

function getActiveNavId(pathname, hash) {
  if (pathname === '/about') return 'about'
  if (pathname.startsWith('/services')) return 'services'
  if (pathname === '/work') return 'work'
  if (pathname === '/contact') return 'contact'
  if (hash === 'services' || hash === 'work') return hash
  return 'home'
}

/**
 * Primary top navigation bar: transparent at top, frosted glass blur on scroll,
 * with a custom morphing toggle and floating glass drawer on mobile.
 */
export function Navbar() {
  const { pathname, hash, handleLinkClick } = useNavigation()
  const activeId = getActiveNavId(pathname, hash)
  const { isOpen, toggle, close } = useMobileMenu()
  const isScrolled = useScrolled(10)

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 w-full border-b transition-all duration-300',
          isScrolled || isOpen
            ? 'border-slate-200/60 bg-white/75 shadow-[0_4px_24px_rgba(15,23,42,0.06)] backdrop-blur-lg'
            : 'border-transparent bg-transparent',
        )}
      >
        <Container fluid className="flex h-16 items-center justify-between lg:h-[68px]">
          <Logo onNavigate={close} />

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-7 lg:gap-8">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(event) => handleLinkClick(event, link.href, close)}
                      className={cn(
                        'text-[14.5px] font-medium transition-colors duration-150',
                        isActive
                          ? 'font-semibold text-[#1d70f5]'
                          : 'text-[#0b1120] hover:text-[#1d70f5]',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>

            <Button
              as="a"
              href={CTA_LINK.href}
              onClick={(event) => handleLinkClick(event, CTA_LINK.href, close)}
              size="sm"
              variant="primary"
            >
              {CTA_LINK.label}
            </Button>
          </nav>

          {/* Animated Morphing Mobile Menu Toggle */}
          <button
            type="button"
            onClick={toggle}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={cn(
              'relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-all duration-300 active:scale-95 md:hidden',
              isOpen
                ? 'border-blue-200 bg-gradient-to-br from-[#eef4ff] to-[#f4eeff] shadow-[0_6px_18px_-4px_rgba(67,83,255,0.28)]'
                : 'border-slate-200/80 bg-white/80 shadow-xs backdrop-blur-sm hover:border-blue-200 hover:bg-white',
            )}
          >
            <span className="relative flex h-4 w-5 flex-col items-end justify-between" aria-hidden="true">
              <span
                className={cn(
                  'block h-[2px] w-5 origin-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isOpen
                    ? 'translate-y-[7px] rotate-45 bg-gradient-to-r from-[#0074ff] to-[#9333ea]'
                    : 'bg-[#0b1120]',
                )}
              />
              <span
                className={cn(
                  'block h-[2px] rounded-full bg-gradient-to-r from-[#0074ff] to-[#9333ea] transition-all duration-250 ease-out',
                  isOpen ? 'w-0 opacity-0' : 'w-3.5 opacity-100',
                )}
              />
              <span
                className={cn(
                  'block h-[2px] w-5 origin-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isOpen
                    ? '-translate-y-[7px] -rotate-45 bg-gradient-to-r from-[#0074ff] to-[#9333ea]'
                    : 'bg-[#0b1120]',
                )}
              />
            </span>
          </button>
        </Container>
      </header>

      <MobileMenuDrawer
        isOpen={isOpen}
        activeId={activeId}
        onLinkClick={handleLinkClick}
        onClose={close}
      />
    </>
  )
}
