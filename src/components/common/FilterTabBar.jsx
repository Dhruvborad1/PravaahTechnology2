import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '../../utils/cn'

/**
 * Filterable tab pill bar with a smooth sliding gradient active indicator.
 */
export function FilterTabBar({
  items,
  activeId,
  onChange,
  ariaLabel,
  className,
  isInView = true,
}) {
  const [indicator, setIndicator] = useState(null)
  const tabListRef = useRef(null)
  const tabRefs = useRef({})

  const measureIndicator = useCallback((id) => {
    const activeButton = tabRefs.current[id]
    if (!activeButton) return

    setIndicator({
      left: activeButton.offsetLeft,
      top: activeButton.offsetTop,
      width: activeButton.offsetWidth,
      height: activeButton.offsetHeight,
    })
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => measureIndicator(activeId))

    const tabListEl = tabListRef.current
    if (!tabListEl || typeof ResizeObserver === 'undefined') {
      return () => cancelAnimationFrame(frame)
    }

    const observer = new ResizeObserver(() => measureIndicator(activeId))
    observer.observe(tabListEl)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [activeId, measureIndicator])

  return (
    <div
      ref={tabListRef}
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'relative flex w-fit max-w-full flex-wrap items-center gap-2.5 transition-all duration-700 ease-out sm:gap-3',
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        className,
      )}
    >
      {indicator && (
        <span
          aria-hidden="true"
          style={{
            transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
            width: `${indicator.width}px`,
            height: `${indicator.height}px`,
          }}
          className="pointer-events-none absolute top-0 left-0 z-0 rounded-full bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea] shadow-[0_6px_18px_-4px_rgba(67,83,255,0.45)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      )}

      {items.map((item) => {
        const isActive = activeId === item.id
        return (
          <button
            key={item.id}
            ref={(el) => {
              tabRefs.current[item.id] = el
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={cn(
              'relative z-10 cursor-pointer rounded-full border px-5 py-2 text-[13.5px] font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-[14px]',
              isActive
                ? cn(
                    'border-transparent text-white',
                    !indicator &&
                      'bg-gradient-to-r from-[#0074ff] via-[#4353ff] to-[#9333ea] shadow-[0_6px_18px_-4px_rgba(67,83,255,0.45)]',
                  )
                : 'border-slate-200/90 bg-transparent text-[#0b1120] hover:border-slate-300 hover:bg-slate-50/70',
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
