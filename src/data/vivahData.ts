export const BRAND = {
  name: 'THE VIVAH',
  tagline: 'Plan • Create • Celebrate',
  taglineUpper: 'PLAN • CREATE • CELEBRATE',
  statement: 'Turn Your Wedding Into a Story.',
  instagramHandle: '@the_vivah.in',
  instagramUrl: 'https://www.instagram.com/the_vivah.in/',
  whatsappDisplay: '+91 95293 25148',
  whatsappDigits: '919529325148',
  // Clean background-removed transparent PNGs created from the user's exact original logo
  logoDark: '/assets/logo-vivah-dark.png',
  logoLight: '/assets/logo-vivah-light.png',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildPackageWhatsAppMessage(packageName: string): string {
  return `Hello THE VIVAH Team!

I'm interested in booking ${packageName}.

Here are my wedding details:
Selected Package: ${packageName}
Couple Names: [Your Names]
Wedding Date: [Enter Date]
Wedding Location: [City / Venue]
Wedding Functions: [Haldi / Mehendi / Sangeet / Wedding / Reception]
Additional Requirements: [Any special preferences or notes]

Please share availability and next steps. Thank you!`;
}

export const GENERAL_WHATSAPP_MESSAGE = `Hello THE VIVAH Team!

I'd love to start a wedding enquiry.

Couple Names: [Your Names]
Wedding Date: [Enter Date]
Wedding Location: [City / Venue]
Wedding Functions: [Haldi / Mehendi / Sangeet / Wedding / Reception]
Additional Requirements: [Any special preferences or notes]

Please share availability and details. Thank you!`;

export const NAV_LINKS = [
  { label: 'Stories', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface BrandStoryCard {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  caption: string;
  isTall?: boolean;
}

// The user's 5 real attached THE VIVAH brand carousel creatives
export const BRAND_STORY_CARDS: BrandStoryCard[] = [
  {
    id: 'story-1',
    image: '/assets/aistudio/IMG-20261228-WA0027_64ffe9dd.jpg',
    alt: 'THE VIVAH slide: Why you need shaadi content creators even if you already have videographers',
    eyebrow: '01 · Why Us',
    title: 'Shaadi Content Creators',
    caption: 'Yes, even if you already have videographers!',
    isTall: true,
  },
  {
    id: 'story-2',
    image: '/assets/aistudio/IMG-20261228-WA0028_5b0b8b1c.jpg',
    alt: 'THE VIVAH slide: What we do as wedding content creators — capturing candid laughs and happy chaos',
    eyebrow: '02 · Our Craft',
    title: 'Moments & Happy Chaos',
    caption: 'Emotional parents, goofy cousins, dance floor madness.',
  },
  {
    id: 'story-3',
    image: '/assets/aistudio/IMG-20261228-WA0029_d47c0ce1.jpg',
    alt: 'THE VIVAH slide: Making memories go live fast — instant edits and wedding cheerleaders',
    eyebrow: '03 · Live & Fast',
    title: 'Instant Edits, On-Site',
    caption: 'Edited reels within hours — sometimes minutes!',
  },
  {
    id: 'story-4',
    image: '/assets/aistudio/IMG-20261228-WA0030_18202791.jpg',
    alt: 'THE VIVAH slide: Because your love deserves more — preserving feelings behind every celebration',
    eyebrow: '04 · The Feeling',
    title: 'Your Love Deserves More',
    caption: 'Stolen glances, inside jokes & real reactions.',
  },
  {
    id: 'story-5',
    image: '/assets/aistudio/IMG-20261228-WA0031_da75ead1.jpg',
    alt: 'THE VIVAH slide: Here to tell your story and preserve special moments forever',
    eyebrow: '05 · Forever',
    title: 'Here to Tell Your Story',
    caption: 'Preserved beautifully, emotionally, forever.',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: 'camera' | 'film' | 'clock' | 'instagram' | 'sparkles' | 'globe';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'content-creation',
    number: '01',
    title: 'Wedding Content Creation',
    description: 'Candid laughs, spontaneous reactions & real-time stories alongside your photographers.',
    icon: 'camera',
  },
  {
    id: 'cinematic-reels',
    number: '02',
    title: 'Cinematic Reels',
    description: 'Trending, emotion-led edits crafted natively for effortless Instagram sharing.',
    icon: 'film',
  },
  {
    id: 'same-day-reels',
    number: '03',
    title: 'Same-Day Reels',
    description: 'Edited videos within hours — sometimes minutes — while the excitement is live.',
    icon: 'clock',
  },
  {
    id: 'social-media',
    number: '04',
    title: 'Social Media Handling',
    description: 'Time-to-time curated Instagram stories & complete wedding feed management.',
    icon: 'instagram',
  },
  {
    id: 'candid-bts',
    number: '05',
    title: 'Candid & BTS Memories',
    description: 'Emotional parents, goofy cousins, stolen glances & tiny unplanned rituals.',
    icon: 'sparkles',
  },
  {
    id: 'digital-invitations',
    number: '06',
    title: 'Digital Wedding Invitations',
    description: 'Custom websites with QR codes, domains, schedules, venue maps & couple story.',
    icon: 'globe',
  },
];

export interface ExperiencePackage {
  id: 'classic' | 'signature' | 'royal' | 'digital';
  index: string;
  title: string;
  tagline: string;
  badge?: string;
  highlights: string[];
  featured?: boolean;
  buttonLabel: string;
  whatsappMessage: string;
}

export const PACKAGES: ExperiencePackage[] = [
  {
    id: 'classic',
    index: '01',
    title: 'The Classic Story',
    tagline: 'Everything your wedding needs to shine live.',
    highlights: [
      '20 Reels & Overall Reels',
      'Curated Instagram Stories',
      'Complete Social Handling',
      'Candid & BTS Moments',
    ],
    buttonLabel: 'Book Now',
    whatsappMessage: buildPackageWhatsAppMessage('The Classic Story'),
  },
  {
    id: 'signature',
    index: '02',
    title: 'The Signature Story',
    tagline: 'Social-ready edits delivered the very same day.',
    highlights: [
      '30 Reels & Overall Reels',
      'Everything in Classic',
      'Social-Ready Content',
      'Same-Day Shoot & Reel',
    ],
    buttonLabel: 'Book Now',
    whatsappMessage: buildPackageWhatsAppMessage('The Signature Story'),
  },
  {
    id: 'royal',
    index: '03',
    badge: 'Most Complete',
    title: 'The Royal Story',
    tagline: 'Full wedding content plus your bespoke invite website.',
    highlights: [
      '35 Reels & Overall Reels',
      'Everything in Signature',
      'Custom Invitation Website',
      'QR Code & Domain Included',
    ],
    featured: true,
    buttonLabel: 'Book Now',
    whatsappMessage: buildPackageWhatsAppMessage('The Royal Story'),
  },
  {
    id: 'digital',
    index: '04',
    badge: 'Standalone',
    title: 'Digital Wedding Invitation',
    tagline: 'Your wedding card, thoughtfully reimagined online.',
    highlights: [
      'Custom Design & Theme',
      'QR Code & Domain',
      'Events, Venue & Map',
      'Couple Story & Gallery',
    ],
    buttonLabel: 'Book Now',
    whatsappMessage: buildPackageWhatsAppMessage('Digital Wedding Invitation'),
  },
];

export const PROCESS_STEPS = [
  { number: '01', title: 'Connect', description: 'Share dates & vision', icon: 'message' as const },
  { number: '02', title: 'Plan', description: 'Curate mood & events', icon: 'compass' as const },
  { number: '03', title: 'Capture', description: 'Live candid coverage', icon: 'camera' as const },
  { number: '04', title: 'Create', description: 'Fast polished edits', icon: 'wand' as const },
  { number: '05', title: 'Celebrate', description: 'Share & relive forever', icon: 'star' as const },
];
