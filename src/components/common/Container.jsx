import { cn } from '../../utils/cn'

/**
 * Page container with consistent horizontal padding and optional fluid full-width mode.
 */
export function Container({ children, fluid = false, className }) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-6 sm:px-10 lg:px-14 xl:px-20',
        !fluid && 'max-w-[1200px]',
        className,
      )}
    >
      {children}
    </div>
  )
}
