import { logoTransparent } from '../../assets'
import { BRAND } from '../../constants/navigation'
import { useNavigation } from '../../hooks/useNavigation'
import { cn } from '../../utils/cn'

/**
 * Brand logo mark paired with the stacked PRAVAAH TECHNOLOGIES wordmark.
 */
export function Logo({ theme = 'light', className, onNavigate }) {
  const isDark = theme === 'dark'
  const { handleLinkClick } = useNavigation()

  return (
    <a
      href="/"
      onClick={(event) => handleLinkClick(event, '/', onNavigate)}
      className={cn('inline-flex items-center gap-1.5 sm:gap-2 group focus-visible:outline-none', className)}
      aria-label={BRAND.fullName}
    >
      <img
        src={logoTransparent}
        alt={`${BRAND.fullName} logo`}
        className="-my-3 h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-105 sm:h-16 lg:h-[72px]"
      />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading text-[15.5px] font-bold tracking-[0.04em] sm:text-[16.5px]',
            isDark ? 'text-white' : 'text-[#0b1120]',
          )}
        >
          {BRAND.name}
        </span>
        <span
          className={cn(
            'mt-0.5 text-[10px] font-semibold tracking-[0.14em] sm:text-[10.5px]',
            isDark ? 'text-slate-400' : 'text-slate-500',
          )}
        >
          {BRAND.tagline}
        </span>
      </div>
    </a>
  )
}
