/**
 * Geometric growth-analytics bar chart illustration for the SEO and Marketing hero section,
 * with multi-directional staggered assembly animation on page mount.
 */
export function SeoMarketingHeroIllustration() {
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
          <linearGradient id="seo-orb-grad" x1="15%" y1="15%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="55%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="seo-bar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="52%" stopColor="#1d64f2" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="seo-square-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>

          <filter id="seo-card-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#1e293b" floodOpacity="0.06" />
          </filter>

          <filter id="seo-badge-shadow" x="-30%" y="-30%" width="160%" height="160%">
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
          fill="url(#seo-orb-grad)"
          className="animate-hero-part"
          style={{
            '--from-x': '56px',
            '--from-y': '-48px',
            '--from-scale': 0.45,
            animationDelay: '340ms',
            animationTimingFunction: 'cubic-bezier(0.34, 1.38, 0.64, 1)',
          }}
        />

        {/* Main analytics card */}
        <g filter="url(#seo-card-shadow)">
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

          {/* Rising gradient bar chart assembling from alternating directions */}
          <rect
            x="120"
            y="220"
            width="34"
            height="54"
            rx="6"
            fill="url(#seo-bar-grad)"
            className="animate-hero-part"
            style={{ '--from-x': '-28px', '--from-y': '36px', animationDelay: '220ms' }}
          />
          <rect
            x="172"
            y="192"
            width="34"
            height="82"
            rx="6"
            fill="url(#seo-bar-grad)"
            className="animate-hero-part"
            style={{ '--from-y': '-38px', animationDelay: '290ms' }}
          />
          <rect
            x="224"
            y="206"
            width="34"
            height="68"
            rx="6"
            fill="url(#seo-bar-grad)"
            className="animate-hero-part"
            style={{ '--from-y': '42px', animationDelay: '360ms' }}
          />
          <rect
            x="276"
            y="160"
            width="34"
            height="114"
            rx="6"
            fill="url(#seo-bar-grad)"
            className="animate-hero-part"
            style={{ '--from-x': '24px', '--from-y': '-38px', animationDelay: '430ms' }}
          />
          <rect
            x="328"
            y="124"
            width="34"
            height="150"
            rx="6"
            fill="url(#seo-bar-grad)"
            className="animate-hero-part"
            style={{ '--from-x': '44px', animationDelay: '500ms' }}
          />
        </g>

        {/* Bottom-left floating search icon badge */}
        <g
          filter="url(#seo-badge-shadow)"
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
          <rect x="52" y="246" width="60" height="60" rx="14" fill="#ffffff" />
          <circle cx="79" cy="273" r="10" stroke="#1d70f5" strokeWidth="2.5" fill="none" />
          <path
            d="M75 271.5a4.5 4.5 0 0 1 4.5-3.5"
            stroke="#1d70f5"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="86.5"
            y1="280.5"
            x2="95"
            y2="289"
            stroke="#1d70f5"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>

        {/* Bottom-right floating gradient square */}
        <rect
          x="408"
          y="286"
          width="26"
          height="26"
          rx="6.5"
          fill="url(#seo-square-grad)"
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
