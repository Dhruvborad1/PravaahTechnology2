/**
 * Geometric smartphone UI-card illustration for the Mobile App Development hero section,
 * with multi-directional staggered assembly animation on page mount.
 */
export function MobileAppHeroIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex w-full max-w-[380px] items-center justify-center sm:max-w-[440px] lg:max-w-[480px]"
    >
      <svg
        viewBox="0 0 480 410"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full select-none overflow-visible"
      >
        <defs>
          <linearGradient id="mobile-orb-grad" x1="15%" y1="15%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="55%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="mobile-banner-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="48%" stopColor="#1d64f2" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="mobile-square-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>

          <filter id="mobile-phone-shadow" x="-20%" y="-15%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#1e293b" floodOpacity="0.1" />
          </filter>

          <filter id="mobile-badge-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0f172a" floodOpacity="0.09" />
          </filter>
        </defs>

        {/* Soft circular backdrop */}
        <circle
          cx="246"
          cy="204"
          r="164"
          fill="#eff2ff"
          className="animate-hero-part"
          style={{ '--from-scale': 0.65, animationDelay: '0ms', animationDuration: '750ms' }}
        />

        {/* Top-right floating gradient orb */}
        <circle
          cx="404"
          cy="96"
          r="22"
          fill="url(#mobile-orb-grad)"
          className="animate-hero-part"
          style={{
            '--from-x': '56px',
            '--from-y': '-48px',
            '--from-scale': 0.45,
            animationDelay: '360ms',
            animationTimingFunction: 'cubic-bezier(0.34, 1.38, 0.64, 1)',
          }}
        />

        {/* Center smartphone mockup */}
        <g filter="url(#mobile-phone-shadow)">
          {/* Dark outer phone body */}
          <rect
            x="174"
            y="54"
            width="144"
            height="292"
            rx="24"
            fill="#0b1120"
            className="animate-hero-part"
            style={{ '--from-y': '54px', '--from-scale': 0.9, animationDelay: '100ms' }}
          />

          {/* White screen */}
          <rect
            x="187"
            y="70"
            width="118"
            height="260"
            rx="15"
            fill="#ffffff"
            className="animate-hero-part"
            style={{ '--from-y': '-32px', '--from-scale': 0.94, animationDelay: '190ms' }}
          />

          {/* Top gradient banner card */}
          <rect
            x="200"
            y="88"
            width="92"
            height="72"
            rx="10"
            fill="url(#mobile-banner-grad)"
            className="animate-hero-part"
            style={{
              '--from-x': '44px',
              '--from-y': '-24px',
              '--from-scale': 0.88,
              animationDelay: '270ms',
            }}
          />

          {/* Three stacked content rows assembling from left, right, and bottom */}
          <rect
            x="200"
            y="176"
            width="92"
            height="36"
            rx="8"
            fill="#e6ebf9"
            className="animate-hero-part"
            style={{ '--from-x': '-42px', animationDelay: '340ms' }}
          />
          <rect
            x="200"
            y="222"
            width="92"
            height="36"
            rx="8"
            fill="#e6ebf9"
            className="animate-hero-part"
            style={{ '--from-x': '42px', animationDelay: '410ms' }}
          />
          <rect
            x="200"
            y="268"
            width="92"
            height="36"
            rx="8"
            fill="#e6ebf9"
            className="animate-hero-part"
            style={{ '--from-y': '38px', animationDelay: '480ms' }}
          />
        </g>

        {/* Bottom-left floating smartphone icon badge */}
        <g
          filter="url(#mobile-badge-shadow)"
          className="animate-hero-part"
          style={{
            '--from-x': '-58px',
            '--from-y': '42px',
            '--from-rotate': '-12deg',
            '--from-scale': 0.72,
            animationDelay: '520ms',
            animationTimingFunction: 'cubic-bezier(0.34, 1.35, 0.64, 1)',
          }}
        >
          <rect x="64" y="252" width="60" height="60" rx="14" fill="#ffffff" />
          <rect
            x="86"
            y="269"
            width="16"
            height="26"
            rx="3.5"
            stroke="#1d70f5"
            strokeWidth="2.4"
            fill="none"
          />
          <circle cx="94" cy="290" r="1.4" fill="#1d70f5" />
        </g>

        {/* Bottom-right floating gradient square */}
        <rect
          x="410"
          y="290"
          width="26"
          height="26"
          rx="6.5"
          fill="url(#mobile-square-grad)"
          className="animate-hero-part"
          style={{
            '--from-x': '52px',
            '--from-y': '48px',
            '--from-rotate': '28deg',
            '--from-scale': 0.45,
            animationDelay: '580ms',
            animationTimingFunction: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
          }}
        />
      </svg>
    </div>
  )
}
