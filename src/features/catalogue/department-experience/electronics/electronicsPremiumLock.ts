/**
 * Electronics premium redesign — Phase 0 feel-good lock (copy + tokens).
 * Visual language: feel-good connected desk aligned with home page shell.
 * @see ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md (prior pulse rollout)
 */
export const ELECTRONICS_L1_CODE = 'electronics' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const ELECTRONICS_HUB_SECTION_STACK = [
  'connected-desk-hero',
  'signal-spotlight-duo',
  'browse-signal-strip',
  'fresh-from-signal-rails',
  'screen-moments-editorial-pair',
  'signature-screen-edit-rail',
  'power-up-confidence-band',
] as const;

export type ElectronicsHubSectionId = (typeof ELECTRONICS_HUB_SECTION_STACK)[number];

/** Home page token mapping — electronics hub uses shared brand shell + sky signal wash in art. */
export const ELECTRONICS_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary tech highlight for signal rings and desk washes — not primary CTA. */
  signalAccent: '#0284c7',
  signalAccentSoft: '#e0f2fe',
  deskWash: '#f8fafc',
} as const;

export type ElectronicsSignalSpotlightTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Primary chapter href slug. */
  hrefSlug: string;
  /** Static SVG under public/assets (Phase 2). */
  artAsset: string;
  pillLabel: string;
};

/** Signal spotlight duo — movie night / pocket everyday (Phase 2). */
export const ELECTRONICS_SIGNAL_SPOTLIGHT_DUO: readonly ElectronicsSignalSpotlightTile[] = [
  {
    slug: 'movie-night',
    title: 'Movie night setup',
    blurb: 'Televisions and sound that turn the living room into cinema night.',
    hrefSlug: 'televisions',
    artAsset: 'hero-spot-movie-night.svg',
    pillLabel: 'Signal pick',
  },
  {
    slug: 'pocket-everyday',
    title: 'Pocket everyday',
    blurb: 'Phones, buds, and wearables that stay sharp from morning to night.',
    hrefSlug: 'mobile-phones',
    artAsset: 'hero-spot-pocket-everyday.svg',
    pillLabel: 'Signal pick',
  },
] as const;

export type ElectronicsPowerUpPromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Power up with confidence band — replaces generic story band on feel-good electronics hub (Phase 5). */
export const ELECTRONICS_POWER_UP_PROMISES: readonly ElectronicsPowerUpPromise[] = [
  {
    glyph: '📶',
    title: 'Genuine specs upfront',
    body: 'Screen size, connectivity, and compatibility called out before you add to cart.',
  },
  {
    glyph: '🛡',
    title: 'Warranty clarity',
    body: 'Brand and coverage notes where the catalogue supplies them — no guesswork at checkout.',
  },
  {
    glyph: '↩',
    title: 'Easy returns on every order',
    body: 'Changed your mind on a model or fit? Returns stay simple before the next upgrade.',
  },
  {
    glyph: '✓',
    title: 'Live picks from the catalogue',
    body: 'Rails and signature shelves pull from the same live electronics inventory as search.',
  },
] as const;

export const ELECTRONICS_POWER_UP_CONFIDENCE_BAND = {
  eyebrow: 'Power up with confidence',
  title: 'Every device deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every signal shelf.',
} as const;

/** CX12 palette — sky cyan for art/CSS secondary accents on feel-good branch. */
export const ELECTRONICS_PREMIUM_DESIGN = {
  tone: 'tech',
  accent: '#0284c7',
  accentSoft: '#e0f2fe',
  heroGradient: 'from-sky-100 via-white to-slate-50',
  cardGradient: 'from-sky-50/90 to-white',
  departmentFeeling: 'Plug in. Power up.',
  hubTagline: 'Everyday connected — ready when you are',
  hubSubtitle:
    'Televisions to wearables — ten signal-sharp collections of electronics for entertainment, work, and everyday carry.',
  hubTrustLine: 'Signal-sharp picks · Live catalogue shelves',
  /** Compact hub link — scrolls to the browse-signal strip below. */
  browseSignalLinkLabel: 'Browse the lineup',
  browseSignalStripAnchor: 'electronics-signal-lineup',
  quickStripLabel: 'Jump to a collection',
  chapterShelfEmptyTitle: 'This module is still booting',
  chapterShelfEmptyBody:
    'Picks for this collection are still syncing — head back to Electronics or try filters.',
  mosaicHeading: 'System modules',
  mosaicSubtitle: 'Ten modules on the board — open one and power up your setup.',
  mosaicTilePattern: 'module-cards' as const,
  imagery: 'electronics-premium-pulse' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: ELECTRONICS_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
  /** Feel-good v2 skips mosaic + pill quick-jump (Phase 3). */
  skipHubMosaic: true as const,
  /** Signal-node horizontal tile — not circular (beds/living), squircle (kitchen), arch (lighting), picture-frame (decor), lane-capsule (sports), spec-chip (appliances), or toran-seal (spiritual). */
  browseSignalIconShape: 'signal-node' as const,
} as const;

/** Hub signature rail — keep ES search (catalogue truth). */
export const ELECTRONICS_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'television',
  label: 'Living-room screen edit',
  title: 'Televisions ready for movie night',
  blurb: 'Sample-catalogue televisions — the clearest entry point into the Electronics department.',
  ctaLabel: 'See all televisions',
  phase5Merchandising: 'theme-es-search-q-television' as const,
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const ELECTRONICS_FRESH_SIGNAL_RAILS = {
  eyebrow: 'Fresh from the signal',
  seeAllLabel: 'See all picks',
  secondaryEyebrow: 'More screen-ready shelves',
} as const;

export type ElectronicsScreenMomentsEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  tone: 'cinema' | 'desk';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const ELECTRONICS_SCREEN_MOMENTS_EDITORIAL_PAIR: readonly ElectronicsScreenMomentsEditorialSpotlight[] =
  [
    { slug: 'home-theatre', eyebrow: 'Sound that fills the room', tone: 'cinema' },
    { slug: 'monitors', eyebrow: 'See your work sharper', tone: 'desk' },
  ] as const;

export type ElectronicsPremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const ELECTRONICS_PREMIUM_COLLECTIONS: ElectronicsPremiumCollectionLock[] = [
  {
    slug: 'televisions',
    manifestName: 'Televisions',
    heroTitle: 'Televisions',
    feelingLine: 'Movie night, upgraded.',
    mosaicTeaser: 'LED and smart TVs for the big screen.',
    moodId: 'electronics--televisions',
  },
  {
    slug: 'home-theatre',
    manifestName: 'Home Theatre',
    heroTitle: 'Home Theatre',
    feelingLine: 'The room becomes the cinema.',
    mosaicTeaser: 'Soundbars and systems that fill the room.',
    moodId: 'electronics--home-theatre',
  },
  {
    slug: 'monitors',
    manifestName: 'Monitors',
    heroTitle: 'Monitors',
    feelingLine: 'See your work sharper.',
    mosaicTeaser: 'Monitors for desks that mean business.',
    moodId: 'electronics--monitors',
  },
  {
    slug: 'mobile-phones',
    manifestName: 'Mobile Phones',
    heroTitle: 'Mobile Phones',
    feelingLine: 'Your whole day, one device.',
    mosaicTeaser: 'Smartphones across every budget.',
    moodId: 'electronics--mobile-phones',
  },
  {
    slug: 'tablets',
    manifestName: 'Tablets',
    heroTitle: 'Tablets',
    feelingLine: 'The couch computer.',
    mosaicTeaser: 'Tablets for reading, notes, and play.',
    moodId: 'electronics--tablets',
  },
  {
    slug: 'headphones-and-earphones',
    manifestName: 'Headphones & Earphones',
    heroTitle: 'Headphones & Earphones',
    feelingLine: 'Your own private venue.',
    mosaicTeaser: 'Headphones and earbuds for every ear.',
    moodId: 'electronics--headphones-and-earphones',
  },
  {
    slug: 'speakers',
    manifestName: 'Speakers',
    heroTitle: 'Speakers',
    feelingLine: 'Sound that moves the party.',
    mosaicTeaser: 'Bluetooth and party speakers.',
    moodId: 'electronics--speakers',
  },
  {
    slug: 'cameras',
    manifestName: 'Cameras',
    heroTitle: 'Cameras',
    feelingLine: 'Keep the moment forever.',
    mosaicTeaser: 'Cameras and lenses for every shot.',
    moodId: 'electronics--cameras',
  },
  {
    slug: 'wearables',
    manifestName: 'Wearables',
    heroTitle: 'Wearables',
    feelingLine: 'Your health, on your wrist.',
    mosaicTeaser: 'Smartwatches and bands that keep count.',
    moodId: 'electronics--wearables',
  },
  {
    slug: 'computer-accessories',
    manifestName: 'Computer Accessories',
    heroTitle: 'Computer Accessories',
    feelingLine: 'The desk, dialed in.',
    mosaicTeaser: 'Keyboards, mice, and desk upgrades.',
    moodId: 'electronics--computer-accessories',
  },
];

const bySlug = new Map(ELECTRONICS_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function electronicsPremiumCollection(slug: string): ElectronicsPremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function electronicsSignalSpotlightTile(slug: string): ElectronicsSignalSpotlightTile | undefined {
  return ELECTRONICS_SIGNAL_SPOTLIGHT_DUO.find((t) => t.slug === slug);
}

export function electronicsFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === ELECTRONICS_L1_CODE && ELECTRONICS_PREMIUM_DESIGN.feelGoodHub === true;
}
