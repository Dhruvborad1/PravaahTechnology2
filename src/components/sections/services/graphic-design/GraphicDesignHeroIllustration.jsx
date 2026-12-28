/**
 * Geometric creative canvas illustration for the Graphic Design hero section,
 * with multi-directional staggered assembly animation on page mount.
 */
export function GraphicDesignHeroIllustration() {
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
          <linearGradient id="graphic-orb-grad" x1="15%" y1="15%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="55%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="graphic-circle-grad" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="52%" stopColor="#1d64f2" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="graphic-square-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>

          <filter id="graphic-card-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#1e293b" floodOpacity="0.06" />
          </filter>

          <filter id="graphic-badge-shadow" x="-30%" y="-30%" width="160%" height="160%">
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

        {/* Top-right floating gradient orb */}
        <circle
          cx="404"
          cy="94"
          r="22"
          fill="url(#graphic-orb-grad)"
          className="animate-hero-part"
          style={{
            '--from-x': '56px',
            '--from-y': '-48px',
            '--from-scale': 0.45,
            animationDelay: '340ms',
            animationTimingFunction: 'cubic-bezier(0.34, 1.38, 0.64, 1)',
          }}
        />

        {/* Main design canvas card */}
        <g filter="url(#graphic-card-shadow)">
          <rect
            x="88"
            y="96"
            width="308"
            height="208"
            rx="20"
            fill="#ffffff"
            className="animate-hero-part"
            style={{ '--from-y': '44px', '--from-scale': 0.92, animationDelay: '100ms' }}
          />

          {/* Blue-purple gradient circle */}
          <circle
            cx="174"
            cy="180"
            r="46"
            fill="url(#graphic-circle-grad)"
            className="animate-hero-part"
            style={{
              '--from-x': '-48px',
              '--from-y': '-36px',
              '--from-scale': 0.65,
              animationDelay: '220ms',
            }}
          />

          {/* Soft lavender rounded square */}
          <rect
            x="242"
            y="156"
            width="102"
            height="102"
            rx="14"
            fill="#decaf9"
            className="animate-hero-part"
            style={{
              '--from-x': '48px',
              '--from-rotate': '14deg',
              '--from-scale': 0.75,
              animationDelay: '300ms',
            }}
          />

          {/* Flowing Bezier vector curve */}
          <path
            d="M 118 282 C 154 224, 198 242, 232 246 C 278 250, 326 218, 366 170"
            stroke="#0066ff"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            className="animate-hero-part"
            style={{ '--from-x': '-44px', '--from-y': '34px', animationDelay: '390ms' }}
          />
        </g>

        {/* Bottom-left floating pencil icon badge */}
        <g
          filter="url(#graphic-badge-shadow)"
          className="animate-hero-part"
          style={{
            '--from-x': '-58px',
            '--from-y': '42px',
            '--from-rotate': '-12deg',
            '--from-scale': 0.72,
            animationDelay: '490ms',
            animationTimingFunction: 'cubic-bezier(0.34, 1.35, 0.64, 1)',
          }}
        >
          <rect x="52" y="246" width="60" height="60" rx="14" fill="#ffffff" />
          <path
            d="M73 285l3.2-10.2 13.3-13.3a2.2 2.2 0 0 1 3.1 0l3.9 3.9a2.2 2.2 0 0 1 0 3.1L83.2 281.8 73 285z"
            stroke="#1d70f5"
            strokeWidth="2.3"
            strokeLinejoin="round"
            fill="none"
          />
          <line x1="87.5" y1="263.5" x2="94.5" y2="270.5" stroke="#1d70f5" strokeWidth="2.2" />
        </g>

        {/* Bottom-right floating gradient square */}
        <rect
          x="408"
          y="286"
          width="26"
          height="26"
          rx="6.5"
          fill="url(#graphic-square-grad)"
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
