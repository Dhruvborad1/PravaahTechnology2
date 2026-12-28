export const TECH_STACK_CONTENT = {
  title: 'Languages and tools we use',
  subtitle: 'Choose a service to see what we use for it.',
}

export const TECH_CATEGORIES = [
  { id: 'web', label: 'Web development' },
  { id: 'app', label: 'App development' },
  { id: 'seo', label: 'SEO and marketing' },
  { id: 'design', label: 'Graphic design' },
  { id: 'video', label: 'Video editing' },
]

export const TECH_TOOLS_BY_CATEGORY = {
  web: [
    {
      id: 'html5',
      name: 'HTML5',
      cardClass:
        'bg-[#fdf4f2] border-[#f6e4df] hover:border-[#E34F26] hover:ring-1 hover:ring-[#E34F26]/25 hover:shadow-[0_12px_26px_-8px_rgba(227,79,38,0.22)]',
      iconType: 'fa-cutout',
      iconClass: 'fa-brands fa-html5 text-[#E34F26]',
      backingClass: 'bg-white h-7 w-6',
    },
    {
      id: 'css3',
      name: 'CSS3',
      cardClass:
        'bg-[#f2f5fb] border-[#e3eaf6] hover:border-[#1572B6] hover:ring-1 hover:ring-[#1572B6]/25 hover:shadow-[0_12px_26px_-8px_rgba(21,114,182,0.22)]',
      iconType: 'fa-cutout',
      iconClass: 'fa-brands fa-css3-alt text-[#1572B6]',
      backingClass: 'bg-white h-7 w-6',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      cardClass:
        'bg-[#fcf9ea] border-[#f2ecd0] hover:border-[#E5B800] hover:ring-1 hover:ring-[#E5B800]/25 hover:shadow-[0_12px_26px_-8px_rgba(229,184,0,0.24)]',
      iconType: 'fa-cutout',
      iconClass: 'fa-brands fa-js text-[#F7DF1E]',
      backingClass: 'bg-[#111827] h-8 w-8 rounded-sm',
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      cardClass:
        'bg-[#f2f7fc] border-[#e1ecf8] hover:border-[#3178C6] hover:ring-1 hover:ring-[#3178C6]/25 hover:shadow-[0_12px_26px_-8px_rgba(49,120,198,0.22)]',
      iconType: 'fa-cutout',
      iconClass: 'fa-brands fa-typescript text-[#3178C6]',
      backingClass: 'bg-white h-8 w-8 rounded-sm',
    },
    {
      id: 'react',
      name: 'React',
      cardClass:
        'bg-[#eff9fb] border-[#def0f4] hover:border-[#00B4D8] hover:ring-1 hover:ring-[#00B4D8]/25 hover:shadow-[0_12px_26px_-8px_rgba(0,180,216,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-react text-[#4cc9f0]',
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      cardClass:
        'bg-[#f2f3f5] border-[#e4e6ea] hover:border-[#0b1120] hover:ring-1 hover:ring-[#0b1120]/20 hover:shadow-[0_12px_26px_-8px_rgba(11,17,32,0.18)]',
      iconType: 'nextjs',
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      cardClass:
        'bg-[#f2f7f2] border-[#e2ede2] hover:border-[#5FA04E] hover:ring-1 hover:ring-[#5FA04E]/25 hover:shadow-[0_12px_26px_-8px_rgba(95,160,78,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-node-js text-[#5FA04E]',
    },
    {
      id: 'php',
      name: 'PHP',
      cardClass:
        'bg-[#f3f4fa] border-[#e4e6f3] hover:border-[#6170b0] hover:ring-1 hover:ring-[#6170b0]/25 hover:shadow-[0_12px_26px_-8px_rgba(97,112,176,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-php text-[#6170b0]',
    },
    {
      id: 'laravel',
      name: 'Laravel',
      cardClass:
        'bg-[#fdf2f2] border-[#f7e2e2] hover:border-[#FF2D20] hover:ring-1 hover:ring-[#FF2D20]/25 hover:shadow-[0_12px_26px_-8px_rgba(255,45,32,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-laravel text-[#FF2D20]',
    },
    {
      id: 'mysql',
      name: 'MySQL',
      cardClass:
        'bg-[#f1f7fa] border-[#e0edf4] hover:border-[#00758F] hover:ring-1 hover:ring-[#00758F]/25 hover:shadow-[0_12px_26px_-8px_rgba(0,117,143,0.22)]',
      iconType: 'mysql',
    },
  ],
  app: [
    {
      id: 'react-native',
      name: 'React Native',
      cardClass:
        'bg-[#eff9fb] border-[#def0f4] hover:border-[#00B4D8] hover:ring-1 hover:ring-[#00B4D8]/25 hover:shadow-[0_12px_26px_-8px_rgba(0,180,216,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-react text-[#4cc9f0]',
    },
    {
      id: 'flutter',
      name: 'Flutter',
      cardClass:
        'bg-[#f2f7fc] border-[#e1ecf8] hover:border-[#027DFD] hover:ring-1 hover:ring-[#027DFD]/25 hover:shadow-[0_12px_26px_-8px_rgba(2,125,253,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-flutter text-[#027DFD]',
    },
    {
      id: 'swift',
      name: 'Swift',
      cardClass:
        'bg-[#fdf4f2] border-[#f6e4df] hover:border-[#F05138] hover:ring-1 hover:ring-[#F05138]/25 hover:shadow-[0_12px_26px_-8px_rgba(240,81,56,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-swift text-[#F05138]',
    },
    {
      id: 'android',
      name: 'Android',
      cardClass:
        'bg-[#f2f7f2] border-[#e2ede2] hover:border-[#3DDC84] hover:ring-1 hover:ring-[#3DDC84]/30 hover:shadow-[0_12px_26px_-8px_rgba(61,220,132,0.24)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-android text-[#3DDC84]',
    },
    {
      id: 'ios',
      name: 'iOS',
      cardClass:
        'bg-[#f2f3f5] border-[#e4e6ea] hover:border-[#111827] hover:ring-1 hover:ring-[#111827]/20 hover:shadow-[0_12px_26px_-8px_rgba(17,24,39,0.18)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-apple text-[#111827]',
    },
    {
      id: 'dart',
      name: 'Dart',
      cardClass:
        'bg-[#f1f7fa] border-[#e0edf4] hover:border-[#0175C2] hover:ring-1 hover:ring-[#0175C2]/25 hover:shadow-[0_12px_26px_-8px_rgba(1,117,194,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-dart-lang text-[#0175C2]',
    },
    {
      id: 'typescript-app',
      name: 'TypeScript',
      cardClass:
        'bg-[#f2f7fc] border-[#e1ecf8] hover:border-[#3178C6] hover:ring-1 hover:ring-[#3178C6]/25 hover:shadow-[0_12px_26px_-8px_rgba(49,120,198,0.22)]',
      iconType: 'fa-cutout',
      iconClass: 'fa-brands fa-typescript text-[#3178C6]',
      backingClass: 'bg-white h-8 w-8 rounded-sm',
    },
    {
      id: 'firebase',
      name: 'Firebase',
      cardClass:
        'bg-[#fcf9ea] border-[#f2ecd0] hover:border-[#F57C00] hover:ring-1 hover:ring-[#F57C00]/25 hover:shadow-[0_12px_26px_-8px_rgba(245,124,0,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-solid fa-fire text-[#F57C00]',
    },
    {
      id: 'play-store',
      name: 'Google Play',
      cardClass:
        'bg-[#f2f7f2] border-[#e2ede2] hover:border-[#01875F] hover:ring-1 hover:ring-[#01875F]/25 hover:shadow-[0_12px_26px_-8px_rgba(1,135,95,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-google-play text-[#01875F]',
    },
    {
      id: 'app-store',
      name: 'App Store',
      cardClass:
        'bg-[#f2f5fb] border-[#e3eaf6] hover:border-[#0D96F6] hover:ring-1 hover:ring-[#0D96F6]/25 hover:shadow-[0_12px_26px_-8px_rgba(13,150,246,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-app-store-ios text-[#0D96F6]',
    },
  ],
  seo: [
    {
      id: 'google',
      name: 'Google SEO',
      cardClass:
        'bg-[#f2f7fc] border-[#e1ecf8] hover:border-[#4285F4] hover:ring-1 hover:ring-[#4285F4]/25 hover:shadow-[0_12px_26px_-8px_rgba(66,133,244,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-google text-[#4285F4]',
    },
    {
      id: 'analytics',
      name: 'Analytics',
      cardClass:
        'bg-[#fcf9ea] border-[#f2ecd0] hover:border-[#E37400] hover:ring-1 hover:ring-[#E37400]/25 hover:shadow-[0_12px_26px_-8px_rgba(227,116,0,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-solid fa-chart-column text-[#E37400]',
    },
    {
      id: 'meta',
      name: 'Meta Ads',
      cardClass:
        'bg-[#f2f5fb] border-[#e3eaf6] hover:border-[#0668E1] hover:ring-1 hover:ring-[#0668E1]/25 hover:shadow-[0_12px_26px_-8px_rgba(6,104,225,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-meta text-[#0668E1]',
    },
    {
      id: 'yoast',
      name: 'Yoast SEO',
      cardClass:
        'bg-[#f6f2fa] border-[#e8dff2] hover:border-[#A4286A] hover:ring-1 hover:ring-[#A4286A]/25 hover:shadow-[0_12px_26px_-8px_rgba(164,40,106,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-yoast text-[#A4286A]',
    },
    {
      id: 'hubspot',
      name: 'HubSpot',
      cardClass:
        'bg-[#fdf4f2] border-[#f6e4df] hover:border-[#FF7A59] hover:ring-1 hover:ring-[#FF7A59]/25 hover:shadow-[0_12px_26px_-8px_rgba(255,122,89,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-hubspot text-[#FF7A59]',
    },
    {
      id: 'mailchimp',
      name: 'Mailchimp',
      cardClass:
        'bg-[#fcf9ea] border-[#f2ecd0] hover:border-[#D4A100] hover:ring-1 hover:ring-[#D4A100]/25 hover:shadow-[0_12px_26px_-8px_rgba(212,161,0,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-mailchimp text-[#111827]',
    },
    {
      id: 'hotjar',
      name: 'Hotjar',
      cardClass:
        'bg-[#fdf2f2] border-[#f7e2e2] hover:border-[#FF3C00] hover:ring-1 hover:ring-[#FF3C00]/25 hover:shadow-[0_12px_26px_-8px_rgba(255,60,0,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-hotjar text-[#FF3C00]',
    },
    {
      id: 'instagram',
      name: 'Social Growth',
      cardClass:
        'bg-[#fdf2f7] border-[#f7dfeb] hover:border-[#E4405F] hover:ring-1 hover:ring-[#E4405F]/25 hover:shadow-[0_12px_26px_-8px_rgba(228,64,95,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-instagram text-[#E4405F]',
    },
  ],
  design: [
    {
      id: 'figma',
      name: 'Figma',
      cardClass:
        'bg-[#fdf4f2] border-[#f6e4df] hover:border-[#F24E1E] hover:ring-1 hover:ring-[#F24E1E]/25 hover:shadow-[0_12px_26px_-8px_rgba(242,78,30,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-figma text-[#F24E1E]',
    },
    {
      id: 'photoshop',
      name: 'Photoshop',
      cardClass:
        'bg-[#f2f6fc] border-[#e1eaf8] hover:border-[#31A8FF] hover:ring-1 hover:ring-[#31A8FF]/25 hover:shadow-[0_12px_26px_-8px_rgba(49,168,255,0.24)]',
      iconType: 'badge',
      badgeText: 'Ps',
      badgeClass: 'bg-[#001E36] text-[#31A8FF]',
    },
    {
      id: 'illustrator',
      name: 'Illustrator',
      cardClass:
        'bg-[#fdf6ee] border-[#f6e8d7] hover:border-[#FF9A00] hover:ring-1 hover:ring-[#FF9A00]/25 hover:shadow-[0_12px_26px_-8px_rgba(255,154,0,0.24)]',
      iconType: 'badge',
      badgeText: 'Ai',
      badgeClass: 'bg-[#330000] text-[#FF9A00]',
    },
    {
      id: 'sketch',
      name: 'Sketch',
      cardClass:
        'bg-[#fcf9ea] border-[#f2ecd0] hover:border-[#FDB300] hover:ring-1 hover:ring-[#FDB300]/25 hover:shadow-[0_12px_26px_-8px_rgba(253,179,0,0.24)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-sketch text-[#FDB300]',
    },
    {
      id: 'branding',
      name: 'Brand Identity',
      cardClass:
        'bg-[#f3f4fa] border-[#e4e6f3] hover:border-[#6366F1] hover:ring-1 hover:ring-[#6366F1]/25 hover:shadow-[0_12px_26px_-8px_rgba(99,102,241,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-solid fa-palette text-[#6366F1]',
    },
    {
      id: 'print',
      name: 'Print Design',
      cardClass:
        'bg-[#f1f7fa] border-[#e0edf4] hover:border-[#0284C7] hover:ring-1 hover:ring-[#0284C7]/25 hover:shadow-[0_12px_26px_-8px_rgba(2,132,199,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-solid fa-pen-nib text-[#0284C7]',
    },
  ],
  video: [
    {
      id: 'premiere',
      name: 'Premiere Pro',
      cardClass:
        'bg-[#f4f2fb] border-[#e6e0f6] hover:border-[#7C5CFF] hover:ring-1 hover:ring-[#7C5CFF]/25 hover:shadow-[0_12px_26px_-8px_rgba(124,92,255,0.22)]',
      iconType: 'badge',
      badgeText: 'Pr',
      badgeClass: 'bg-[#00005B] text-[#9999FF]',
    },
    {
      id: 'after-effects',
      name: 'After Effects',
      cardClass:
        'bg-[#f3f2fb] border-[#e3e0f6] hover:border-[#7C5CFF] hover:ring-1 hover:ring-[#7C5CFF]/25 hover:shadow-[0_12px_26px_-8px_rgba(124,92,255,0.22)]',
      iconType: 'badge',
      badgeText: 'Ae',
      badgeClass: 'bg-[#00005B] text-[#9999FF]',
    },
    {
      id: 'reels',
      name: 'Reels & Shorts',
      cardClass:
        'bg-[#fdf2f2] border-[#f7e2e2] hover:border-[#FF0000] hover:ring-1 hover:ring-[#FF0000]/25 hover:shadow-[0_12px_26px_-8px_rgba(255,0,0,0.2)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-youtube text-[#FF0000]',
    },
    {
      id: 'tiktok-video',
      name: 'Short Video',
      cardClass:
        'bg-[#f2f3f5] border-[#e4e6ea] hover:border-[#111827] hover:ring-1 hover:ring-[#111827]/20 hover:shadow-[0_12px_26px_-8px_rgba(17,24,39,0.18)]',
      iconType: 'fa',
      iconClass: 'fa-brands fa-tiktok text-[#111827]',
    },
    {
      id: 'motion',
      name: 'Motion Graphics',
      cardClass:
        'bg-[#eff9fb] border-[#def0f4] hover:border-[#0891B2] hover:ring-1 hover:ring-[#0891B2]/25 hover:shadow-[0_12px_26px_-8px_rgba(8,145,178,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-solid fa-film text-[#0891B2]',
    },
    {
      id: 'audio',
      name: 'Audio & Cuts',
      cardClass:
        'bg-[#f2f7f2] border-[#e2ede2] hover:border-[#16A34A] hover:ring-1 hover:ring-[#16A34A]/25 hover:shadow-[0_12px_26px_-8px_rgba(22,163,74,0.22)]',
      iconType: 'fa',
      iconClass: 'fa-solid fa-sliders text-[#16A34A]',
    },
  ],
}
