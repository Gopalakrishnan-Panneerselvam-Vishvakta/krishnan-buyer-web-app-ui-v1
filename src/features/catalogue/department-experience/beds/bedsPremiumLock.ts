/**
 * Beds & Mattresses premium redesign — Phase 0 lock (copy + tokens).
 * Visual language: feel-good daybreak rest aligned with home page shell.
 * @see BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see BEDS-PREMIUM-EXPERIENCE-PLAN.md (prior dusk rollout)
 */
export const BEDS_L1_CODE = 'beds-and-mattresses' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const BEDS_HUB_SECTION_STACK = [
  'rest-hero-grid',
  'quick-rest-strip',
  'tonights-picks-rails',
  'rest-editorial-pair',
  'signature-sleep-rail',
  'rest-assured-band',
] as const;

export type BedsHubSectionId = (typeof BEDS_HUB_SECTION_STACK)[number];

/** Home page token mapping — beds hub uses shared brand shell + sleep accent wash. */
export const BEDS_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary sleep highlight for art frames and icon rings — not primary CTA. */
  sleepAccent: '#38bdf8',
  sleepAccentSoft: '#f0f9ff',
} as const;

export type BedsRestHeroSideTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Static SVG under public/assets (Phase 1). */
  artAsset: string;
};

/** Hero grid side promos — mattresses + beds (Phase 1 SereneHero v2). */
export const BEDS_REST_HERO_SIDE_TILES: readonly BedsRestHeroSideTile[] = [
  {
    slug: 'mattresses',
    title: 'Mattresses',
    blurb: 'Support you feel the morning after.',
    artAsset: 'hero-side-mattresses.svg',
  },
  {
    slug: 'beds',
    title: 'Beds',
    blurb: 'The frame your whole day leans on.',
    artAsset: 'hero-side-beds.svg',
  },
] as const;

export type BedsRestPromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Rest assured band — replaces generic story band on beds hub (Phase 5). */
export const BEDS_REST_PROMISES: readonly BedsRestPromise[] = [
  {
    glyph: '🚚',
    title: 'Careful delivery',
    body: 'Bulky sleep essentials handled with room-to-room care — not left at the curb.',
  },
  {
    glyph: '🌙',
    title: 'Comfort you can trust',
    body: 'Rest-tested picks from live catalogue shelves — supportive layers that hold up night after night.',
  },
  {
    glyph: '↩',
    title: 'Easy returns',
    body: 'Changed your mind? Wind-down purchases should stay stress-free through checkout and returns.',
  },
  {
    glyph: '✓',
    title: 'Sleep-ready support',
    body: 'Questions on fit, firmness, or frames? Help is a tap away before lights out.',
  },
] as const;

export const BEDS_REST_ASSURED_BAND = {
  eyebrow: 'Rest assured',
  title: 'Wind down with confidence',
  blurb: 'The same feel-good standards you expect on home — applied to every sleep shelf.',
} as const;

/** CX5 palette — daybreak rest for art/CSS. */
export const BEDS_PREMIUM_DESIGN = {
  tone: 'serene',
  accent: '#38bdf8',
  accentIndigo: '#93c5fd',
  accentSoft: '#f0f9ff',
  heroGradient: 'from-sky-50 via-white to-slate-50',
  cardGradient: 'from-sky-50/90 to-white',
  departmentFeeling: 'Unwind into something softer.',
  hubTagline: 'Your best sleep starts here',
  hubSubtitle:
    'Beds, mattresses, and everything between you and eight good hours — ten collections built for deep rest.',
  hubTrustLine: 'Rest-tested picks · Live catalogue shelves',
  /** Compact hub link — scrolls to the chapter icon strip below. */
  chooseRitualsLinkLabel: 'Choose your rituals',
  quickStripLabel: 'Jump to a collection',
  chapterShelfEmptyTitle: 'This shelf is tucked in for the night',
  chapterShelfEmptyBody:
    'Picks for this collection are being refreshed — drift back to Beds & Mattresses or try filters.',
  imagery: 'beds-premium-dusk' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: BEDS_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
} as const;

/** Hub signature rail — keep ES search (catalogue truth). */
export const BEDS_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'sleep',
  label: "Tonight's rest edit",
  title: 'Pieces that make bedtime the best time',
  blurb:
    'Supportive mattresses, solid frames, and calm bedside companions — start where the day ends.',
  ctaLabel: 'See all sleep picks',
  phase5Merchandising: 'theme-es-search-q-sleep' as const,
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const BEDS_TONIGHTS_PICKS_RAILS = {
  eyebrow: "Tonight's picks",
  seeAllLabel: 'See all picks',
} as const;

export type BedsRestEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  /** Home CategorySpotlightPair overlay tone. */
  tone: 'sky' | 'rest';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const BEDS_REST_EDITORIAL_PAIR: readonly BedsRestEditorialSpotlight[] = [
  { slug: 'storage-beds', eyebrow: 'Rest smarter', tone: 'sky' },
  { slug: 'sofa-cum-beds', eyebrow: 'Double duty', tone: 'rest' },
] as const;

export type BedsPremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const BEDS_PREMIUM_COLLECTIONS: BedsPremiumCollectionLock[] = [
  {
    slug: 'beds',
    manifestName: 'Beds',
    heroTitle: 'Beds',
    feelingLine: 'The frame your whole day leans on.',
    mosaicTeaser: 'King, queen, single, and poster beds built for deep rest.',
    moodId: 'beds-and-mattresses--beds',
  },
  {
    slug: 'mattresses',
    manifestName: 'Mattresses',
    heroTitle: 'Mattresses',
    feelingLine: 'Support you feel the morning after.',
    mosaicTeaser: 'Memory foam, latex, and orthopaedic comfort for every sleeper.',
    moodId: 'beds-and-mattresses--mattresses',
  },
  {
    slug: 'storage-beds',
    manifestName: 'Storage Beds',
    heroTitle: 'Storage Beds',
    feelingLine: 'Calm rooms hide their clutter under the mattress.',
    mosaicTeaser: 'Hydraulic and drawer beds that tidy as you sleep.',
    moodId: 'beds-and-mattresses--storage-beds',
  },
  {
    slug: 'sofa-cum-beds',
    manifestName: 'Sofa Cum Beds',
    heroTitle: 'Sofa Cum Beds',
    feelingLine: 'Daytime seat, midnight guest bed.',
    mosaicTeaser: 'Fold-outs and futons for rooms that do double duty.',
    moodId: 'beds-and-mattresses--sofa-cum-beds',
  },
  {
    slug: 'bunk-and-loft-beds',
    manifestName: 'Bunk & Loft Beds',
    heroTitle: 'Bunk & Loft Beds',
    feelingLine: 'Two good nights stacked in one footprint.',
    mosaicTeaser: 'Space-saving bunks and lofts for shared bedrooms.',
    moodId: 'beds-and-mattresses--bunk-and-loft-beds',
  },
  {
    slug: 'bed-frames-and-bases',
    manifestName: 'Bed Frames & Bases',
    heroTitle: 'Bed Frames & Bases',
    feelingLine: 'Quiet foundations that never creak at 2 a.m.',
    mosaicTeaser: 'Slatted frames, platforms, and bases that hold steady.',
    moodId: 'beds-and-mattresses--bed-frames-and-bases',
  },
  {
    slug: 'kids-and-baby-beds',
    manifestName: 'Kids & Baby Beds',
    heroTitle: 'Kids & Baby Beds',
    feelingLine: 'Safe little nests for the lightest sleepers.',
    mosaicTeaser: 'Cots, cribs, and first beds that grow with them.',
    moodId: 'beds-and-mattresses--kids-and-baby-beds',
  },
  {
    slug: 'bed-accessories',
    manifestName: 'Bed Accessories',
    heroTitle: 'Bed Accessories',
    feelingLine: 'The small comforts that finish the bed.',
    mosaicTeaser: 'Headboard cushions, bed skirts, and finishing touches.',
    moodId: 'beds-and-mattresses--bed-accessories',
  },
  {
    slug: 'mattress-accessories',
    manifestName: 'Mattress Accessories',
    heroTitle: 'Mattress Accessories',
    feelingLine: 'Protectors and toppers that keep comfort fresh.',
    mosaicTeaser: 'Toppers, protectors, and covers for a longer mattress life.',
    moodId: 'beds-and-mattresses--mattress-accessories',
  },
  {
    slug: 'bedroom-storage',
    manifestName: 'Bedroom Storage',
    heroTitle: 'Bedroom Storage',
    feelingLine: 'Everything in its place before lights out.',
    mosaicTeaser: 'Nightstands, dressers, and calm-keeping bedroom storage.',
    moodId: 'beds-and-mattresses--bedroom-storage',
  },
];

const bySlug = new Map(BEDS_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function bedsPremiumCollection(slug: string): BedsPremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function bedsRestHeroSideTile(slug: string): BedsRestHeroSideTile | undefined {
  return BEDS_REST_HERO_SIDE_TILES.find((t) => t.slug === slug);
}

export function bedsFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === BEDS_L1_CODE && BEDS_PREMIUM_DESIGN.feelGoodHub === true;
}
