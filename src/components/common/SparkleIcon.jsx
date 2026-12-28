import { cn } from '../../utils/cn'

/**
 * Font Awesome star icon used in the services ticker bar.
 */
export function SparkleIcon({ className }) {
  return (
    <i
      className={cn('fa-solid fa-star shrink-0 text-[11px]', className)}
      aria-hidden="true"
    />
  )
}
