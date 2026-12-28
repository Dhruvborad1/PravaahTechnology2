import { cn } from '../../utils/cn'

const VARIANT_STYLES = {
  primary:
    'bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea] text-white shadow-[0_8px_22px_-6px_rgba(67,83,255,0.45)] hover:shadow-[0_12px_26px_-6px_rgba(147,51,234,0.5)] hover:brightness-105 hover:-translate-y-0.5',
  secondary:
    'bg-white text-[#0b1120] border border-slate-200/90 shadow-xs hover:border-slate-300 hover:bg-slate-50/80 hover:-translate-y-0.5',
}

const SIZE_STYLES = {
  sm: 'px-6 py-2.5 text-[13.5px]',
  md: 'px-7 py-3.5 text-[14.5px]',
}

/**
 * Pill-shaped button or anchor CTA supporting primary gradient and secondary outlined variants.
 */
export function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  const Component = as

  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center rounded-full font-semibold tracking-[-0.01em] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600',
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
