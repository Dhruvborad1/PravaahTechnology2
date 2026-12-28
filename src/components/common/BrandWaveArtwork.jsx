const PIXEL_SQUARES = [
  { x: 925, y: 184, w: 36, h: 36, rx: 4, delay: 740, dx: 5, dy: -8, dur: 4.8 },
  { x: 809, y: 269, w: 21, h: 21, rx: 3, delay: 560, dx: 3, dy: -5, dur: 4.1 },
  { x: 852, y: 253, w: 46, h: 46, rx: 5, delay: 640, dx: 4, dy: -7, dur: 5.2 },
  { x: 935, y: 283, w: 43, h: 44, rx: 4, delay: 790, dx: 6, dy: -6, dur: 4.5 },
  { x: 898, y: 342, w: 16, h: 17, rx: 3, delay: 680, dx: 3, dy: -6, dur: 3.9 },
  { x: 922, y: 364, w: 20, h: 20, rx: 3, delay: 840, dx: 5, dy: -5, dur: 4.6 },
  { x: 775, y: 396, w: 13, h: 14, rx: 2.5, delay: 520, dx: 3, dy: -4, dur: 3.8 },
  { x: 816, y: 384, w: 43, h: 44, rx: 5, delay: 610, dx: 4, dy: -6, dur: 5.0 },
  { x: 893, y: 429, w: 29, h: 31, rx: 4, delay: 760, dx: 5, dy: -7, dur: 4.3 },
  { x: 840, y: 474, w: 21, h: 23, rx: 3, delay: 700, dx: 3, dy: -5, dur: 4.7 },
]

/**
 * Vector flowing wave and pixel brand artwork for the Home hero section,
 * featuring a Pravaah-inspired surging wave reveal and weightless drifting pixels.
 */
export function BrandWaveArtwork({ className }) {
  return (
    <div aria-hidden="true" className={className}>
      <svg
        viewBox="0 155 1000 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full select-none overflow-visible"
      >
        <defs>
          {/* Left Wave Gradient */}
          <linearGradient id="gradLeftWave" x1="0%" y1="30%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#00e1ff" />
            <stop offset="28%" stopColor="#0095ff" />
            <stop offset="65%" stopColor="#3b4bff" />
            <stop offset="100%" stopColor="#a800ff" />
          </linearGradient>

          {/* Small Petal Gradient */}
          <linearGradient id="gradPetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#008cff" />
            <stop offset="100%" stopColor="#0044dd" />
          </linearGradient>

          {/* Top Ribbon Gradient */}
          <linearGradient id="gradTopRibbon" x1="0%" y1="90%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0035c5" />
            <stop offset="45%" stopColor="#0066ff" />
            <stop offset="100%" stopColor="#0080ff" />
          </linearGradient>

          {/* Middle Ribbon Gradient */}
          <linearGradient id="gradMidRibbon" x1="0%" y1="90%" x2="100%" y2="10%">
            <stop offset="0%" stopColor="#002ab3" />
            <stop offset="35%" stopColor="#293dff" />
            <stop offset="75%" stopColor="#6b2cff" />
            <stop offset="100%" stopColor="#9b00ff" />
          </linearGradient>

          {/* Bottom Ribbon Gradient */}
          <linearGradient id="gradBotRibbon" x1="0%" y1="95%" x2="100%" y2="5%">
            <stop offset="0%" stopColor="#19008c" />
            <stop offset="50%" stopColor="#5d00d9" />
            <stop offset="100%" stopColor="#a300ff" />
          </linearGradient>

          {/* Pixel Squares Gradient */}
          <linearGradient id="gradPixel" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#242bff" />
            <stop offset="55%" stopColor="#6f00ff" />
            <stop offset="100%" stopColor="#b400ff" />
          </linearGradient>
        </defs>

        {/* Bottom-left flowing wave */}
        <path
          d="M 22 590
             C 55 510, 128 500, 196 545
             C 265 590, 345 695, 463 712
             C 385 735, 290 715, 210 645
             C 145 588, 82 548, 22 590 Z"
          fill="url(#gradLeftWave)"
          className="animate-pravaah-wave"
          style={{ '--wave-x': '-70px', '--wave-y': '18px', animationDelay: '40ms' }}
        />

        {/* Small teardrop/petal shape with gentle crest drift */}
        <g
          className="animate-pravaah-wave"
          style={{ '--wave-x': '-42px', '--wave-y': '30px', animationDelay: '180ms' }}
        >
          <path
            d="M 213 520
               C 248 492, 286 492, 332 533
               C 305 552, 265 558, 213 520 Z"
            fill="url(#gradPetal)"
            className="animate-pravaah-drift"
            style={{ '--drift-x': '3px', '--drift-y': '-5px', '--drift-duration': '5.2s', animationDelay: '1.1s' }}
          />
        </g>

        {/* Top sweeping ribbon */}
        <path
          d="M 282 572
             C 340 572, 385 520, 442 430
             C 515 315, 608 210, 770 245
             C 655 258, 570 330, 488 455
             C 418 562, 355 628, 282 572 Z"
          fill="url(#gradTopRibbon)"
          className="animate-pravaah-wave"
          style={{ '--wave-x': '-54px', '--wave-y': '42px', animationDelay: '220ms' }}
        />

        {/* Middle sweeping ribbon */}
        <path
          d="M 364 630
             C 425 630, 475 568, 540 480
             C 620 370, 708 282, 856 320
             L 856 355
             C 738 355, 660 415, 578 525
             C 508 618, 440 662, 364 630 Z"
          fill="url(#gradMidRibbon)"
          className="animate-pravaah-wave"
          style={{ '--wave-x': '-60px', '--wave-y': '46px', animationDelay: '340ms' }}
        />

        {/* Bottom sweeping ribbon */}
        <path
          d="M 457 675
             C 512 668, 558 612, 610 545
             C 658 482, 708 428, 782 438
             C 718 468, 672 528, 622 595
             C 572 660, 520 698, 457 675 Z"
          fill="url(#gradBotRibbon)"
          className="animate-pravaah-wave"
          style={{ '--wave-x': '-48px', '--wave-y': '50px', animationDelay: '460ms' }}
        />

        {/* Floating rounded pixel squares bursting from the wave current and drifting gently */}
        {PIXEL_SQUARES.map((sq, index) => (
          <g
            key={`${sq.x}-${sq.y}`}
            className="animate-hero-part"
            style={{
              '--from-x': `${-54 - (index % 3) * 14}px`,
              '--from-y': `${26 + (index % 4) * 10}px`,
              '--from-scale': 0.2,
              '--from-rotate': `${index % 2 === 0 ? -18 : 22}deg`,
              animationDelay: `${sq.delay}ms`,
              animationDuration: '800ms',
              animationTimingFunction: 'cubic-bezier(0.34, 1.38, 0.64, 1)',
            }}
          >
            <rect
              x={sq.x}
              y={sq.y}
              width={sq.w}
              height={sq.h}
              rx={sq.rx}
              fill="url(#gradPixel)"
              className="animate-pravaah-drift"
              style={{
                '--drift-x': `${sq.dx}px`,
                '--drift-y': `${sq.dy}px`,
                '--drift-duration': `${sq.dur}s`,
                animationDelay: `${sq.delay + 750}ms`,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
