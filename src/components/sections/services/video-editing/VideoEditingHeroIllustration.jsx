/**
 * Geometric video-player and timeline illustration for the Video Editing hero section,
 * with multi-directional staggered assembly animation on page mount.
 */
export function VideoEditingHeroIllustration() {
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
          <linearGradient id="video-orb-grad" x1="15%" y1="15%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="55%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="video-player-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00a6ff" />
            <stop offset="48%" stopColor="#1d64f2" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="video-square-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>

          <filter id="video-player-shadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#1e293b" floodOpacity="0.08" />
          </filter>

          <filter id="video-badge-shadow" x="-30%" y="-30%" width="160%" height="160%">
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

        {/* Main video player frame */}
        <g filter="url(#video-player-shadow)">
          <rect
            x="98"
            y="102"
            width="294"
            height="184"
            rx="18"
            fill="url(#video-player-grad)"
            className="animate-hero-part"
            style={{
              '--from-x': '-40px',
              '--from-y': '-28px',
              '--from-scale': 0.9,
              animationDelay: '120ms',
            }}
          />

          {/* Centered white play triangle */}
          <path
            d="M228 164L274 194L228 224V164Z"
            fill="#ffffff"
            className="animate-hero-part"
            style={{
              '--from-x': '36px',
              '--from-scale': 0.55,
              animationDelay: '260ms',
              animationTimingFunction: 'cubic-bezier(0.34, 1.38, 0.64, 1)',
            }}
          />

          {/* Overlapping top-right blue-purple orb */}
          <circle
            cx="404"
            cy="100"
            r="22"
            fill="url(#video-orb-grad)"
            className="animate-hero-part"
            style={{
              '--from-x': '56px',
              '--from-y': '-48px',
              '--from-scale': 0.45,
              animationDelay: '340ms',
              animationTimingFunction: 'cubic-bezier(0.34, 1.38, 0.64, 1)',
            }}
          />

          {/* Five timeline clip blocks assembling from alternating directions */}
          <rect
            x="108"
            y="304"
            width="44"
            height="18"
            rx="4"
            fill="#ccd8f9"
            className="animate-hero-part"
            style={{ '--from-x': '-36px', '--from-y': '28px', animationDelay: '320ms' }}
          />
          <rect
            x="165"
            y="304"
            width="44"
            height="18"
            rx="4"
            fill="#ccd8f9"
            className="animate-hero-part"
            style={{ '--from-y': '36px', animationDelay: '370ms' }}
          />
          <rect
            x="222"
            y="304"
            width="44"
            height="18"
            rx="4"
            fill="#ccd8f9"
            className="animate-hero-part"
            style={{ '--from-y': '-24px', animationDelay: '420ms' }}
          />
          <rect
            x="279"
            y="304"
            width="44"
            height="18"
            rx="4"
            fill="#ccd8f9"
            className="animate-hero-part"
            style={{ '--from-y': '36px', animationDelay: '470ms' }}
          />
          <rect
            x="336"
            y="304"
            width="44"
            height="18"
            rx="4"
            fill="#ccd8f9"
            className="animate-hero-part"
            style={{ '--from-x': '36px', '--from-y': '28px', animationDelay: '520ms' }}
          />
        </g>

        {/* Bottom-left floating video-play icon badge */}
        <g
          filter="url(#video-badge-shadow)"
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
          <rect x="52" y="250" width="60" height="60" rx="14" fill="#ffffff" />
          <rect
            x="69"
            y="269"
            width="26"
            height="22"
            rx="4.5"
            stroke="#1d70f5"
            strokeWidth="2.4"
            fill="none"
          />
          <path d="M79.5 275.5L86.5 280L79.5 284.5V275.5Z" fill="#1d70f5" />
        </g>

        {/* Bottom-right floating gradient square */}
        <rect
          x="410"
          y="288"
          width="26"
          height="26"
          rx="6.5"
          fill="url(#video-square-grad)"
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
