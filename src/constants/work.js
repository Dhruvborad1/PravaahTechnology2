import {
  easycalcPreview,
  gbJewellersFull,
  gbJewellersPreview,
  goServicesFull,
  goServicesPreview,
  pngwalePreview,
  swiftMoveFull,
  swiftMovePreview,
  textoraPreview,
  wildpikPreview,
} from '../assets'

export const OUR_WORK_CONTENT = {
  title: 'Our work',
  ctaLabel: 'See all projects',
  ctaHref: '/work',
}

export const WORK_PAGE_CONTENT = {
  title: 'Our work',
  subtitle: 'Our own startup websites and projects for clients.',
}

export const WORK_FILTER_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile app' },
  { id: 'seo-marketing', label: 'SEO and marketing' },
  { id: 'graphic-design', label: 'Graphic design' },
  { id: 'video-editing', label: 'Video editing' },
]

export const WORK_PAGE_PROJECTS = [
  {
    id: 'wildpik',
    filterKey: 'web',
    category: 'Web Development',
    title: 'Wildpik',
    description:
      'A platform to download free high-quality PNG, JPG, vector, clipart, and background images for designers and creators.',
    image: wildpikPreview,
    href: 'https://wildpik.com/',
  },
  {
    id: 'pngwale',
    filterKey: 'web',
    category: 'Web Development',
    title: 'PNGWale',
    description:
      'Download free transparent PNG images, vectors, clipart and shapes for personal and commercial use.',
    image: pngwalePreview,
    href: 'https://pngwale.com/',
  },
  {
    id: 'textora',
    filterKey: 'web',
    category: 'Web Development',
    title: 'Textora',
    description:
      "India's smart textile marketplace connecting manufacturers, wholesalers, and buyers. Source from 6,400+ verified Indian mills with live pricing.",
    image: textoraPreview,
    href: 'https://textile-weave-elegance.vercel.app/',
  },
  {
    id: 'gb-jewellers',
    filterKey: 'web',
    category: 'Web Development',
    title: 'G B Jewellers',
    description:
      'Luxury Jewellery Studio. Handcrafted gold, diamond, and bridal jewellery designed for your most precious moments.',
    image: gbJewellersPreview,
    href: gbJewellersFull,
  },
  {
    id: 'swiftmove',
    filterKey: 'web',
    category: 'Web Design',
    title: 'SwiftMove',
    description:
      'Reliable Transport. Delivered With Confidence. Safe, fast, and secure logistics solutions tailored to your business needs.',
    image: swiftMovePreview,
    href: swiftMoveFull,
  },
  {
    id: 'go-services',
    filterKey: 'web',
    category: 'Web Development',
    title: 'GO Services',
    description:
      'A Daily Routine Services & Renovation Company offering Home Cleaning, Beauty & Care, and Bike Service.',
    image: goServicesPreview,
    href: goServicesFull,
  },
  {
    id: 'local-services-booking',
    filterKey: 'web',
    category: 'Sample: Web',
    title: 'Local services booking',
    description: 'Find a service, pick a time and book online.',
    previewType: 'web',
  },
  {
    id: 'easycalc',
    filterKey: 'mobile',
    category: 'Mobile Apps',
    title: 'EasyCalc',
    description:
      'EasyCalc - Quick Calculator is a calculator app that helps you perform the calculations you need in your daily life with a single app. It is very easy to use.',
    image: easycalcPreview,
    href: 'https://play.google.com/store/apps/details?id=com.easycalc.quickcalculator',
  },
  {
    id: 'delivery-partner-app',
    filterKey: 'mobile',
    category: 'Sample: Mobile app',
    title: 'Delivery partner app',
    description: 'Orders, routes and status updates.',
    previewType: 'mobile',
  },
  {
    id: 'clinic-growth-campaign',
    filterKey: 'seo-marketing',
    category: 'Sample: SEO and marketing',
    title: 'Clinic growth campaign',
    description: 'Website SEO and local search.',
    previewType: 'web',
  },
  {
    id: 'store-social-media',
    filterKey: 'seo-marketing',
    category: 'Sample: SEO and marketing',
    title: 'Store social media',
    description: 'Monthly posts and ad campaigns.',
    previewType: 'web',
  },
  {
    id: 'institute-lead-campaign',
    filterKey: 'seo-marketing',
    category: 'Sample: SEO and marketing',
    title: 'Institute lead campaign',
    description: 'Landing page and search ads.',
    previewType: 'web',
  },
  {
    id: 'brand-identity-kit',
    filterKey: 'graphic-design',
    category: 'Sample: Graphic design',
    title: 'Brand identity kit',
    description: 'Logo, colours and templates.',
    previewType: 'brand',
  },
  {
    id: 'product-packaging',
    filterKey: 'graphic-design',
    category: 'Sample: Graphic design',
    title: 'Product packaging',
    description: 'Box and label design.',
    previewType: 'brand',
  },
  {
    id: 'festival-post-series',
    filterKey: 'graphic-design',
    category: 'Sample: Graphic design',
    title: 'Festival post series',
    description: 'Social media creatives.',
    previewType: 'brand',
  },
  {
    id: 'product-promo-reels',
    filterKey: 'video-editing',
    category: 'Sample: Video editing',
    title: 'Product promo reels',
    description: 'Short videos with motion text.',
    previewType: 'video',
  },
  {
    id: 'youtube-episodes',
    filterKey: 'video-editing',
    category: 'Sample: Video editing',
    title: 'YouTube episodes',
    description: 'Editing, subtitles and thumbnails.',
    previewType: 'video',
  },
  {
    id: 'event-highlight-film',
    filterKey: 'video-editing',
    category: 'Sample: Video editing',
    title: 'Event highlight film',
    description: 'A short recap with music.',
    previewType: 'video',
  },
]

const HOME_WORK_ORDER = ['wildpik', 'pngwale', 'easycalc']

export const OUR_WORK_PROJECTS = HOME_WORK_ORDER.map((id) =>
  WORK_PAGE_PROJECTS.find((project) => project.id === id),
).filter(Boolean)
