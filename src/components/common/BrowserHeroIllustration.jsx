/**
 * Shared geometric UI-card illustration used across About and service detail hero sections,
 * with multi-directional staggered assembly animation on page mount.
 */
export function BrowserHeroIllustration() {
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
          <linearGradient id="hero-orb-grad" x1="15%" y1="15%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="55%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="hero-banner-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="48%" stopColor="#1d64f2" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="hero-square-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>

          <filter id="hero-card-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#1e293b" floodOpacity="0.06" />
          </filter>

          <filter id="hero-badge-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0f172a" floodOpacity="0.09" />
          </filter>
        </defs>

        {/* Soft circular backdrop */}
        <circle
          cx="246"
          cy="198"
          r="164"
          fill="#eff2ff"
          className="animate-hero-part"
          style={{ '--from-scale': 0.65, animationDelay: '0ms', animationDuration: '750ms' }}
        />

        {/* Main browser / dashboard card */}
        <g filter="url(#hero-card-shadow)">
          {/* White body behind banner and feature blocks */}
          <rect
            x="106"
            y="102"
            width="278"
            height="206"
            rx="20"
            fill="#ffffff"
            className="animate-hero-part"
            style={{ '--from-y': '42px', '--from-scale': 0.92, animationDelay: '100ms' }}
          />

          {/* Top dark header bar */}
          <rect
            x="86"
            y="76"
            width="318"
            height="36"
            rx="18"
            fill="#0b1120"
            className="animate-hero-part"
            style={{ '--from-x': '-54px', '--from-y': '-36px', animationDelay: '180ms' }}
          />

          {/* Overlapping top-right blue-purple orb */}
          <circle
            cx="400"
            cy="84"
            r="22"
            fill="url(#hero-orb-grad)"
            className="animate-hero-part"
            style={{
              '--from-x': '56px',
              '--from-y': '-48px',
              '--from-scale': 0.45,
              animationDelay: '320ms',
              animationTimingFunction: 'cubic-bezier(0.34, 1.38, 0.64, 1)',
            }}
          />

          {/* Wide gradient banner block */}
          <rect
            x="120"
            y="128"
            width="250"
            height="84"
            rx="12"
            fill="url(#hero-banner-grad)"
            className="animate-hero-part"
            style={{ '--from-x': '52px', '--from-scale': 0.9, animationDelay: '250ms' }}
          />

          {/* Three equal feature blocks assembling from left, bottom, and right */}
          <rect
            x="120"
            y="228"
            width="74"
            height="58"
            rx="10"
            fill="#e6ebf9"
            className="animate-hero-part"
            style={{ '--from-x': '-40px', '--from-y': '36px', animationDelay: '320ms' }}
          />
          <rect
            x="208"
            y="228"
            width="74"
            height="58"
            rx="10"
            fill="#e6ebf9"
            className="animate-hero-part"
            style={{ '--from-y': '48px', animationDelay: '390ms' }}
          />
          <rect
            x="296"
            y="228"
            width="74"
            height="58"
            rx="10"
            fill="#e6ebf9"
            className="animate-hero-part"
            style={{ '--from-x': '40px', '--from-y': '36px', animationDelay: '460ms' }}
          />
        </g>

        {/* Bottom-left floating window icon badge */}
        <g
          filter="url(#hero-badge-shadow)"
          className="animate-hero-part"
          style={{
            '--from-x': '-58px',
            '--from-y': '42px',
            '--from-rotate': '-12deg',
            '--from-scale': 0.72,
            animationDelay: '500ms',
            animationTimingFunction: 'cubic-bezier(0.34, 1.35, 0.64, 1)',
          }}
        >
          <rect x="76" y="246" width="60" height="60" rx="14" fill="#ffffff" />
          <rect
            x="94"
            y="265"
            width="24"
            height="22"
            rx="4"
            stroke="#1d70f5"
            strokeWidth="2.5"
            fill="none"
          />
          <line x1="94" y1="272" x2="118" y2="272" stroke="#1d70f5" strokeWidth="2.2" />
        </g>

        {/* Bottom-right floating gradient square */}
        <rect
          x="396"
          y="286"
          width="26"
          height="26"
          rx="6.5"
          fill="url(#hero-square-grad)"
          className="animate-hero-part"
          style={{
            '--from-x': '52px',
            '--from-y': '48px',
            '--from-rotate': '28deg',
            '--from-scale': 0.45,
            animationDelay: '560ms',
            animationTimingFunction: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
          }}
        />
      </svg>
    </div>
  )
}
