/**
 * Home Appliances premium redesign — Phase 0 lock (copy + tokens).
 * Visual language: feel-good quiet utility aligned with home page shell.
 * @see APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md (prior showroom rollout)
 */
export const APPLIANCES_L1_CODE = 'home-appliances' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const APPLIANCES_HUB_SECTION_STACK = [
  'quiet-utility-hero',
  'power-spotlight-duo',
  'browse-the-floor-strip',
  'quiet-picks-rails',
  'utility-editorial-pair',
  'signature-smart-utility-rail',
  'run-confidence-band',
] as const;

export type AppliancesHubSectionId = (typeof APPLIANCES_HUB_SECTION_STACK)[number];

/** Home page token mapping — appliances hub uses shared brand shell + steel utility wash in art. */
export const APPLIANCES_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary utility highlight for spec-chip rings and energy stripes — not primary CTA. */
  utilityAccent: '#1d4ed8',
  utilityAccentSoft: '#dbeafe',
  steelWash: '#eff6ff',
} as const;

export type AppliancesPowerSpotlightTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Primary chapter href slug. */
  hrefSlug: string;
  /** Static SVG under public/assets (Phase 2). */
  artAsset: string;
  pillLabel: string;
};

/** Power spotlight duo — cool the room / morning counter (Phase 2). */
export const APPLIANCES_POWER_SPOTLIGHT_DUO: readonly AppliancesPowerSpotlightTile[] = [
  {
    slug: 'cool-the-room',
    title: 'Cool the room',
    blurb: 'Coolers, ACs, and air that behaves when the day heats up.',
    hrefSlug: 'cooling-and-air-treatment',
    artAsset: 'hero-spot-cool-the-room.svg',
    pillLabel: 'Utility pick',
  },
  {
    slug: 'morning-counter',
    title: 'Morning counter',
    blurb: 'Mixers, kettles, and helpers that start breakfast on time.',
    hrefSlug: 'kitchen-appliances',
    artAsset: 'hero-spot-morning-counter.svg',
    pillLabel: 'Utility pick',
  },
] as const;

export type AppliancesRunPromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Run with confidence band — replaces generic story band on feel-good appliances hub (Phase 5). */
export const APPLIANCES_RUN_PROMISES: readonly AppliancesRunPromise[] = [
  {
    glyph: '⚡',
    title: 'Energy and specs, spelled out',
    body: 'Wattage, capacity, and star ratings called out before you add to cart.',
  },
  {
    glyph: '🔇',
    title: 'Quiet performance you can trust',
    body: 'Live catalogue specs for machines built to hum, not shout.',
  },
  {
    glyph: '↩',
    title: 'Easy returns on every order',
    body: 'Changed your mind on a fit or finish? Returns stay simple before the next chore.',
  },
  {
    glyph: '✓',
    title: 'Live picks from the catalogue',
    body: 'Rails and signature shelves pull from the same live appliance inventory as search.',
  },
] as const;

export const APPLIANCES_RUN_CONFIDENCE_BAND = {
  eyebrow: 'Run with confidence',
  title: 'Every plug deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every utility shelf.',
} as const;

/** CX11 palette — showroom steel for art/CSS secondary accents. */
export const APPLIANCES_PREMIUM_DESIGN = {
  tone: 'focus',
  accent: '#1d4ed8',
  accentSoft: '#dbeafe',
  heroGradient: 'from-blue-100 via-white to-slate-100',
  cardGradient: 'from-blue-50/90 to-white',
  departmentFeeling: 'Steel, white, and ready.',
  hubTagline: 'Quiet power for every room',
  hubSubtitle:
    'Large appliances to personal care — ten collections of quiet workhorses that keep the house humming.',
  hubTrustLine: 'Spec-checked picks · Live catalogue shelves',
  /** Compact hub link — scrolls to the browse-the-floor spec-chip strip below. */
  browseTheFloorLinkLabel: 'Browse the floor',
  browseTheFloorStripAnchor: 'appliances-browse-floor',
  quickStripLabel: 'Jump to a collection',
  chapterShelfEmptyTitle: 'This unit is still in transit',
  chapterShelfEmptyBody:
    'Picks for this collection are being installed — head back to Home Appliances or try filters.',
  mosaicHeading: 'The floor units',
  mosaicSubtitle: 'Ten units on the showroom floor — open a spec card and take one home.',
  mosaicTilePattern: 'spec-cards' as const,
  imagery: 'appliances-premium-showroom' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: APPLIANCES_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
  /** Feel-good v2 skips mosaic + pill quick-jump (Phase 3). */
  skipHubMosaic: true as const,
  /** Spec-chip horizontal tile — not circular (beds/living), squircle (kitchen), arch (lighting), picture-frame (decor), or lane-capsule (sports). */
  browseTheFloorIconShape: 'spec-chip' as const,
} as const;

/** Hub signature rail — keep ES search (catalogue truth). */
export const APPLIANCES_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'stabilizer',
  label: 'Smart utility edit',
  title: 'Guardians for the machines that run your day',
  blurb: 'Voltage stabilizers and cooling-side essentials — the quiet gear that protects what you already own.',
  ctaLabel: 'See all stabilizers',
  phase5Merchandising: 'theme-es-search-q-stabilizer' as const,
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const APPLIANCES_QUIET_PICKS_RAILS = {
  eyebrow: 'Quiet picks from the floor',
  seeAllLabel: 'See all picks',
  secondaryEyebrow: 'More workhorse picks',
} as const;

export type AppliancesUtilityEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  tone: 'fridge' | 'purifier';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const APPLIANCES_UTILITY_EDITORIAL_PAIR: readonly AppliancesUtilityEditorialSpotlight[] = [
  { slug: 'large-appliances', eyebrow: 'Big machines, bigger relief', tone: 'fridge' },
  { slug: 'water-solutions', eyebrow: 'Every glass, worry-free', tone: 'purifier' },
] as const;

export type AppliancesPremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const APPLIANCES_PREMIUM_COLLECTIONS: AppliancesPremiumCollectionLock[] = [
  {
    slug: 'large-appliances',
    manifestName: 'Large Appliances',
    heroTitle: 'Large Appliances',
    feelingLine: 'Big machines, bigger relief.',
    mosaicTeaser: 'Fridges, washers, and the heavy lifters.',
    moodId: 'home-appliances--large-appliances',
  },
  {
    slug: 'kitchen-appliances',
    manifestName: 'Kitchen Appliances',
    heroTitle: 'Kitchen Appliances',
    feelingLine: 'Breakfast runs on these.',
    mosaicTeaser: 'Mixers, kettles, and cooktop helpers.',
    moodId: 'home-appliances--kitchen-appliances',
  },
  {
    slug: 'small-appliances',
    manifestName: 'Small Appliances',
    heroTitle: 'Small Appliances',
    feelingLine: 'Small plugs, daily wins.',
    mosaicTeaser: 'Irons, fans, and everyday helpers.',
    moodId: 'home-appliances--small-appliances',
  },
  {
    slug: 'home-care',
    manifestName: 'Home Care',
    heroTitle: 'Home Care',
    feelingLine: 'A cleaner house, less effort.',
    mosaicTeaser: 'Vacuums and cleaners that do the rounds.',
    moodId: 'home-appliances--home-care',
  },
  {
    slug: 'cooling-and-air-treatment',
    manifestName: 'Cooling & Air Treatment',
    heroTitle: 'Cooling & Air Treatment',
    feelingLine: 'Cool heads all summer.',
    mosaicTeaser: 'Coolers, ACs, and air that behaves.',
    moodId: 'home-appliances--cooling-and-air-treatment',
  },
  {
    slug: 'laundry-and-garment-care',
    manifestName: 'Laundry & Garment Care',
    heroTitle: 'Laundry & Garment Care',
    feelingLine: 'Laundry day, handled.',
    mosaicTeaser: 'Washers, dryers, and garment care.',
    moodId: 'home-appliances--laundry-and-garment-care',
  },
  {
    slug: 'water-solutions',
    manifestName: 'Water Solutions',
    heroTitle: 'Water Solutions',
    feelingLine: 'Every glass, worry-free.',
    mosaicTeaser: 'Purifiers, heaters, and water gear.',
    moodId: 'home-appliances--water-solutions',
  },
  {
    slug: 'dishwashers',
    manifestName: 'Dishwashers',
    heroTitle: 'Dishwashers',
    feelingLine: 'Dinner ends at the table.',
    mosaicTeaser: 'Dishwashers that take the last chore.',
    moodId: 'home-appliances--dishwashers',
  },
  {
    slug: 'personal-care-appliances',
    manifestName: 'Personal Care Appliances',
    heroTitle: 'Personal Care Appliances',
    feelingLine: 'Ready in ten minutes flat.',
    mosaicTeaser: 'Trimmers, dryers, and grooming tech.',
    moodId: 'home-appliances--personal-care-appliances',
  },
  {
    slug: 'appliance-accessories',
    manifestName: 'Appliance Accessories',
    heroTitle: 'Appliance Accessories',
    feelingLine: 'Guard the machines you love.',
    mosaicTeaser: 'Stabilizers, covers, and spare parts.',
    moodId: 'home-appliances--appliance-accessories',
  },
];

const bySlug = new Map(APPLIANCES_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function appliancesPremiumCollection(slug: string): AppliancesPremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function appliancesPowerSpotlightTile(slug: string): AppliancesPowerSpotlightTile | undefined {
  return APPLIANCES_POWER_SPOTLIGHT_DUO.find((t) => t.slug === slug);
}

export function appliancesFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === APPLIANCES_L1_CODE && APPLIANCES_PREMIUM_DESIGN.feelGoodHub === true;
}
