import { cn } from '../../utils/cn'

/**
 * Renders brand icons for technology and creative tools using Font Awesome or custom marks.
 */
export function ToolLogo({ tool }) {
  if (tool.iconType === 'nextjs') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className="h-12 w-12">
        <circle cx="24" cy="24" r="20" fill="#0b1120" />
        <path
          d="M17.5 32V16h3.1l10.2 13.4V16H33v16h-2.9L19.9 18.7V32h-2.4Z"
          fill="#ffffff"
        />
      </svg>
    )
  }

  if (tool.iconType === 'mysql') {
    return (
      <svg viewBox="0 0 64 56" fill="none" aria-hidden="true" className="h-[52px] w-[60px]">
        <path
          d="M11 13.5C14 11.5 17 10 21 9.5C25 9 29 10 32 12C35 10.5 38 10.5 40 12C38.5 14 37.5 16 37.5 18C41.5 22.5 44.5 28.5 45.5 35.5C48.5 36.5 51 38.5 52 41C49 40.5 46.5 39.5 44.5 38.5C43.5 41.5 41.5 44 38.5 45.5C39.5 42.5 40.5 39.5 40.5 36.5C37 31 33 26.5 28 23.5C25 25 22 26 19.5 26C21.5 24 22.5 22 23 20C19.5 18 16.5 16.5 13.5 15.5C12 15 11 14.2 11 13.5Z"
          stroke="#00758F"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19" cy="13" r="1.4" fill="#00758F" />
      </svg>
    )
  }

  if (tool.iconType === 'badge') {
    return (
      <span
        aria-hidden="true"
        className={cn(
          'flex h-12 w-12 items-center justify-center rounded-xl text-[18px] font-extrabold tracking-tight shadow-xs',
          tool.badgeClass,
        )}
      >
        {tool.badgeText}
      </span>
    )
  }

  if (tool.iconType === 'fa-cutout') {
    return (
      <span className="relative inline-flex h-12 w-12 items-center justify-center">
        <span aria-hidden="true" className={cn('absolute', tool.backingClass)} />
        <i className={cn(tool.iconClass, 'relative z-10 text-[46px] leading-none')} aria-hidden="true" />
      </span>
    )
  }

  return <i className={cn(tool.iconClass, 'text-[44px] leading-none')} aria-hidden="true" />
}
