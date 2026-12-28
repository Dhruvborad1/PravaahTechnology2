/**
 * Multi-strand flowing cyan-to-purple decorative SVG wave lines above the service ticker.
 */
export function WaveDivider() {
  return (
    <div aria-hidden="true" className="w-full overflow-hidden leading-none select-none">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="h-12 w-full sm:h-16 lg:h-[76px] xl:h-[92px]"
        fill="none"
      >
        <defs>
          <linearGradient id="wave-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#9333ea" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="wave-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="wave-grad-3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#818cf8" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        <path
          d="M-20 72 C 130 10, 270 10, 420 62 C 570 114, 700 112, 850 56 C 1000 0, 1130 2, 1280 58 C 1360 88, 1410 92, 1460 72"
          stroke="url(#wave-grad-1)"
          strokeWidth="1.8"
        />
        <path
          d="M-20 82 C 135 20, 275 22, 425 72 C 575 122, 705 118, 855 66 C 1005 14, 1135 16, 1285 68 C 1365 96, 1415 98, 1460 80"
          stroke="url(#wave-grad-2)"
          strokeWidth="1.4"
        />
        <path
          d="M-20 92 C 140 32, 280 34, 430 82 C 580 128, 710 124, 860 76 C 1010 26, 1140 28, 1290 78 C 1370 104, 1420 104, 1460 88"
          stroke="url(#wave-grad-3)"
          strokeWidth="1.15"
        />
        <path
          d="M-20 102 C 145 44, 285 46, 435 92 C 585 134, 715 130, 865 86 C 1015 38, 1145 40, 1295 88 C 1375 112, 1425 110, 1460 96"
          stroke="url(#wave-grad-3)"
          strokeWidth="0.95"
        />
      </svg>
    </div>
  )
}
