/**
 * Furniture premium redesign — Phase 0 feel-good lock (copy + tokens).
 * Visual language: feel-good open-plan rooms aligned with home page shell.
 * @see FURNITURE-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see FURNITURE-PREMIUM-EXPERIENCE-PLAN.md (prior editorial rollout)
 */
export const FURNITURE_L1_CODE = 'furniture-home-and-office' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const FURNITURE_HUB_SECTION_STACK = [
  'open-plan-room-hero',
  'room-band-spotlight-duo',
  'walk-through-rooms-strip',
  'comfort-forward-rails',
  'room-moments-editorial-pair',
  'signature-comfort-rail',
  'settle-in-confidence-band',
] as const;

export type FurnitureHubSectionId = (typeof FURNITURE_HUB_SECTION_STACK)[number];

/** Home page token mapping — furniture hub uses shared brand shell + honey wood wash in art. */
export const FURNITURE_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary wood highlight for baseboard stripes and room washes — not primary CTA. */
  roomAccent: '#b45309',
  roomAccentSoft: '#fef3c7',
  roomWash: '#fffbeb',
} as const;

export type FurnitureRoomBandSpotlightTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Primary chapter href slug. */
  hrefSlug: string;
  /** Static SVG under public/assets (Phase 2). */
  artAsset: string;
  pillLabel: string;
};

/** Room-band spotlight duo — living zone / work zone (Phase 2). */
export const FURNITURE_ROOM_BAND_SPOTLIGHT_DUO: readonly FurnitureRoomBandSpotlightTile[] = [
  {
    slug: 'living-zone',
    title: 'Living zone',
    blurb: 'Sink-in sofas and seating that turn empty corners into favourite places.',
    hrefSlug: 'sofas',
    artAsset: 'hero-spot-living-zone.svg',
    pillLabel: 'Room pick',
  },
  {
    slug: 'work-zone',
    title: 'Work zone',
    blurb: 'Desks and chairs built for focus — professional setups that fit real homes.',
    hrefSlug: 'office-furniture',
    artAsset: 'hero-spot-work-zone.svg',
    pillLabel: 'Room pick',
  },
] as const;

export type FurnitureSettlePromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Settle in with confidence band — replaces generic story band on feel-good furniture hub (Phase 5). */
export const FURNITURE_SETTLE_PROMISES: readonly FurnitureSettlePromise[] = [
  {
    glyph: '🪛',
    title: 'Assembly guidance upfront',
    body: 'What ships flat-pack, what arrives ready — called out before you add to cart.',
  },
  {
    glyph: '🪵',
    title: 'Durable frames you can trust',
    body: 'Solid builds and honest materials for sofas, storage, and everyday work setups.',
  },
  {
    glyph: '🚚',
    title: 'Room delivery, handled',
    body: 'Large pieces coordinated to your floor — not left guessing at the doorstep.',
  },
  {
    glyph: '↩',
    title: 'Easy returns on every order',
    body: 'Changed your mind on a finish or fit? Returns stay simple before the next room refresh.',
  },
] as const;

export const FURNITURE_SETTLE_CONFIDENCE_BAND = {
  eyebrow: 'Settle in with confidence',
  title: 'Every room deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every furniture shelf.',
} as const;

/** CX0 palette — honey amber for art/CSS secondary accents on feel-good branch. */
export const FURNITURE_PREMIUM_DESIGN = {
  tone: 'warm',
  accent: '#b45309',
  accentSoft: '#fef3c7',
  heroGradient: 'from-amber-100 via-white to-orange-50',
  cardGradient: 'from-amber-50/90 to-white',
  departmentFeeling: 'Warm wood, honest comfort.',
  hubTagline: 'Every room, ready for real life',
  hubSubtitle:
    'From sink-in sofas to focused home-office setups — ten collections that turn empty corners into favourite places.',
  hubTrustLine: 'Curated collections · Live catalogue shelves',
  /** Compact hub link — scrolls to the walk-through-rooms strip below. */
  walkThroughRoomsLinkLabel: 'Walk through the rooms',
  walkThroughRoomsStripAnchor: 'furniture-walk-rooms',
  quickStripLabel: 'Jump to a collection',
  chapterShelfEmptyTitle: "We're refreshing this shelf",
  chapterShelfEmptyBody:
    'Products for this collection are being updated — browse the department hub or try filters.',
  mosaicHeading: 'Choose your room',
  mosaicSubtitle: '',
  mosaicTilePattern: 'feeling-line' as const,
  imagery: 'premium-svg-vignettes' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: FURNITURE_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
  /** Feel-good v2 skips mosaic + pill quick-jump (Phase 3). */
  skipHubMosaic: true as const,
  /** Doorway-portal horizontal tile — not circular (beds/living), squircle (kitchen), lantern arch (lighting), picture-frame (decor), lane-capsule (sports), spec-chip (appliances), toran-seal (spiritual), or signal-node (electronics). */
  walkThroughRoomsIconShape: 'doorway-portal' as const,
} as const;

/** Hub signature rail — Phase 5: keep ES search (merchandising lock). */
export const FURNITURE_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'sofa',
  label: 'The comfort edit',
  title: 'Sofas the whole house argues over',
  blurb:
    'Deep seats, easy fabrics, and frames built for everyday life — pulled live from catalogue search.',
  ctaLabel: 'See all sofas',
  /** Phase 5 — documented choice (not switching to L1 mood primary). */
  phase5Merchandising: 'theme-es-search-q-sofa' as const,
  phase5Optional: 'mood-catalog-primary-on-l1-sofas-l3',
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const FURNITURE_COMFORT_FORWARD_RAILS = {
  eyebrow: 'Comfort-forward picks',
  seeAllLabel: 'See all picks',
  secondaryEyebrow: 'More comfort edits',
} as const;

export type FurnitureRoomMomentsEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  tone: 'dining' | 'storage';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const FURNITURE_ROOM_MOMENTS_EDITORIAL_PAIR: readonly FurnitureRoomMomentsEditorialSpotlight[] =
  [
    { slug: 'tables', eyebrow: 'Surfaces for meals and work', tone: 'dining' },
    { slug: 'wardrobes', eyebrow: 'Storage that calms mornings', tone: 'storage' },
  ] as const;

export type FurniturePremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  /** One-line feel-good mood under hero (premium redesign). */
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const FURNITURE_PREMIUM_COLLECTIONS: FurniturePremiumCollectionLock[] = [
  {
    slug: 'sofas',
    manifestName: 'Sofas',
    heroTitle: 'Sofas',
    feelingLine: 'Sink-in seats for everyday living rooms.',
    mosaicTeaser: 'Sectionals, recliners, and sets for the heart of your home.',
    moodId: 'furniture-home-and-office--sofas',
  },
  {
    slug: 'seating',
    manifestName: 'Seating',
    heroTitle: 'Seating',
    feelingLine: 'Chairs that pull the room together.',
    mosaicTeaser: 'Dining, lounge, and office seating with real comfort.',
    moodId: 'furniture-home-and-office--seating',
  },
  {
    slug: 'tables',
    manifestName: 'Tables',
    heroTitle: 'Tables',
    feelingLine: 'Surfaces for meals, work, and everything in between.',
    mosaicTeaser: 'Coffee, dining, and study tables sized for Indian homes.',
    moodId: 'furniture-home-and-office--tables',
  },
  {
    slug: 'tv-units',
    manifestName: 'TV Units',
    heroTitle: 'TV Units',
    feelingLine: 'Clean lines that frame your screen and hide the clutter.',
    mosaicTeaser: 'Entertainment units with storage for consoles and cables.',
    moodId: 'furniture-home-and-office--tv-units',
  },
  {
    slug: 'wardrobes',
    manifestName: 'Wardrobes',
    heroTitle: 'Wardrobes',
    feelingLine: 'Storage that keeps mornings calm.',
    mosaicTeaser: 'Sliding, hinged, and compact wardrobes for every bedroom.',
    moodId: 'furniture-home-and-office--wardrobes',
  },
  {
    slug: 'cabinets-and-storage',
    manifestName: 'Cabinets & Storage',
    heroTitle: 'Cabinets & Storage',
    feelingLine: 'Smart hideaways for busy homes.',
    mosaicTeaser: 'Chests, shelves, and cabinets that tame everyday mess.',
    moodId: 'furniture-home-and-office--cabinets-and-storage',
  },
  {
    slug: 'office-furniture',
    manifestName: 'Office Furniture',
    heroTitle: 'Office Furniture',
    feelingLine: 'Desks and chairs built for focus at home.',
    mosaicTeaser: 'Work-from-home setups that feel professional, not cramped.',
    moodId: 'furniture-home-and-office--office-furniture',
  },
  {
    slug: 'outdoor-furniture',
    manifestName: 'Outdoor Furniture',
    heroTitle: 'Outdoor Furniture',
    feelingLine: 'Weather-ready pieces for balconies and gardens.',
    mosaicTeaser: 'Outdoor sofas, tables, and loungers for open-air living.',
    moodId: 'furniture-home-and-office--outdoor-furniture',
  },
  {
    slug: 'entryway-furniture',
    manifestName: 'Entryway Furniture',
    heroTitle: 'Entryway Furniture',
    feelingLine: 'A confident first impression as you walk in.',
    mosaicTeaser: 'Shoe racks, consoles, and benches for the threshold.',
    moodId: 'furniture-home-and-office--entryway-furniture',
  },
  {
    slug: 'furniture-accessories',
    manifestName: 'Furniture Accessories',
    heroTitle: 'Furniture Accessories',
    feelingLine: 'Small touches that finish the room.',
    mosaicTeaser: 'Organisers, protectors, and add-ons that complete the setup.',
    moodId: 'furniture-home-and-office--furniture-accessories',
  },
];

const bySlug = new Map(FURNITURE_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function furniturePremiumCollection(slug: string): FurniturePremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function furnitureRoomBandSpotlightTile(slug: string): FurnitureRoomBandSpotlightTile | undefined {
  return FURNITURE_ROOM_BAND_SPOTLIGHT_DUO.find((t) => t.slug === slug);
}

export function furnitureFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === FURNITURE_L1_CODE && FURNITURE_PREMIUM_DESIGN.feelGoodHub === true;
}
