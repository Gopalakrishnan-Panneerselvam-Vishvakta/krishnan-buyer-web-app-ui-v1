/**
 * Kitchen & Dining premium redesign — Phase 0 lock (copy + tokens).
 * Visual language: feel-good gather & feast aligned with home page shell.
 * @see KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md (prior market rollout)
 */
export const KITCHEN_L1_CODE = 'kitchen-and-dining' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const KITCHEN_HUB_SECTION_STACK = [
  'gather-table-hero',
  'course-spotlight-trio',
  'pick-a-course-strip',
  'chefs-picks-rails',
  'gather-editorial-pair',
  'signature-gather-rail',
  'gather-confidence-band',
] as const;

export type KitchenHubSectionId = (typeof KITCHEN_HUB_SECTION_STACK)[number];

/** Home page token mapping — kitchen hub uses shared brand shell + herb accent wash. */
export const KITCHEN_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary gather highlight for art frames and icon rings — not primary CTA. */
  gatherAccent: '#15803d',
  gatherAccentSoft: '#dcfce7',
  gatherCream: '#fffbeb',
  gatherCitrus: '#fef9c3',
} as const;

export type KitchenCourseSpotlightTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Static SVG under public/assets (Phase 1). */
  artAsset: string;
};

/** Three-course spotlight row — cookware, dinnerware, serveware (Phase 1). */
export const KITCHEN_COURSE_SPOTLIGHT_TILES: readonly KitchenCourseSpotlightTile[] = [
  {
    slug: 'cookware',
    title: 'Cookware',
    blurb: 'Pots and pans that keep weeknight dinners moving.',
    artAsset: 'hero-spot-cookware.svg',
  },
  {
    slug: 'dinnerware',
    title: 'Dinnerware',
    blurb: 'Plates and bowls ready for everyday meals and guests.',
    artAsset: 'hero-spot-dinnerware.svg',
  },
  {
    slug: 'serveware',
    title: 'Serveware',
    blurb: 'Platters and bowls that make sharing feel effortless.',
    artAsset: 'hero-spot-serveware.svg',
  },
] as const;

export type KitchenGatherPromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Gather with confidence band — replaces generic story band on feel-good kitchen hub (Phase 5). */
export const KITCHEN_GATHER_PROMISES: readonly KitchenGatherPromise[] = [
  {
    glyph: '🍽',
    title: 'Fragile serveware, handled with care',
    body: 'Glass, ceramic, and delicate pieces packed to survive the journey to your table.',
  },
  {
    glyph: '🍳',
    title: 'Cookware you can trust',
    body: 'Live catalogue picks for everyday cooking — sturdy pans and sets that keep performing.',
  },
  {
    glyph: '↩',
    title: 'Easy returns',
    body: 'Changed your mind on a set or colour? Returns stay simple before the next gathering.',
  },
  {
    glyph: '✓',
    title: 'Host-ready support',
    body: 'Questions on sizes, materials, or sets? Help is a tap away before you set the table.',
  },
] as const;

export const KITCHEN_GATHER_CONFIDENCE_BAND = {
  eyebrow: 'Gather with confidence',
  title: 'Everything for tables that stay late',
  blurb: 'The same feel-good standards you expect on home — applied to every kitchen shelf.',
} as const;

/** CX7 palette — market fresh gather for art/CSS. */
export const KITCHEN_PREMIUM_DESIGN = {
  tone: 'market',
  accent: '#15803d',
  accentSoft: '#dcfce7',
  accentCream: '#fffbeb',
  heroGradient: 'from-lime-50 via-white to-amber-50',
  cardGradient: 'from-green-50/90 to-white',
  departmentFeeling: 'Fresh herbs, full tables.',
  hubTagline: 'Where every good day is plated',
  hubSubtitle:
    'Cookware, dinnerware, and serveware — ten collections built for kitchens that cook loud and tables that stay late.',
  hubTrustLine: 'Market-fresh picks · Live catalogue shelves',
  /** Compact hub link — scrolls to the pick-a-course icon strip below. */
  chooseCourseLinkLabel: 'Pick a course',
  pickCourseStripAnchor: 'kitchen-pick-a-course',
  quickStripLabel: 'Jump to a collection',
  chapterShelfEmptyTitle: 'This shelf is being refreshed',
  chapterShelfEmptyBody:
    'Picks for this collection are being updated — return to Kitchen & Dining or try filters.',
  imagery: 'kitchen-premium-market' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: KITCHEN_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
  /** Feel-good v2 skips mosaic + pill quick-jump (Phase 3). */
  skipHubMosaic: true as const,
  /** Squircle plate icon frame — not circular (beds/living). */
  pickCourseIconShape: 'squircle-plate' as const,
} as const;

/** Hub signature rail — keep ES search (catalogue truth). */
export const KITCHEN_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'kitchen',
  label: 'Gather edit',
  title: 'Kitchen favourites guests always ask about',
  blurb:
    'Dinner sets, sturdy cookware, and serve-worthy pieces — everything for meals that turn into memories.',
  ctaLabel: 'See all kitchen picks',
  phase5Merchandising: 'theme-es-search-q-kitchen' as const,
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const KITCHEN_CHEFS_PICKS_RAILS = {
  eyebrow: "Chef's picks",
  seeAllLabel: 'See all picks',
} as const;

export type KitchenGatherEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  /** Home CategorySpotlightPair overlay tone. */
  tone: 'bake' | 'gather';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const KITCHEN_GATHER_EDITORIAL_PAIR: readonly KitchenGatherEditorialSpotlight[] = [
  { slug: 'baking', eyebrow: 'Bake & share', tone: 'bake' },
  { slug: 'bar-glasses', eyebrow: 'Raise a glass', tone: 'gather' },
] as const;

export type KitchenPremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const KITCHEN_PREMIUM_COLLECTIONS: KitchenPremiumCollectionLock[] = [
  {
    slug: 'cookware',
    manifestName: 'Cookware',
    heroTitle: 'Cookware',
    feelingLine: 'Pots and pans that keep weeknight dinners moving.',
    mosaicTeaser: 'Sturdy pans, kadais, and everyday cooking sets.',
    moodId: 'kitchen-and-dining--cookware',
  },
  {
    slug: 'dinnerware',
    manifestName: 'Dinnerware',
    heroTitle: 'Dinnerware',
    feelingLine: 'Plates and bowls ready for everyday meals and guests.',
    mosaicTeaser: 'Dinner sets, plates, and bowls for every table size.',
    moodId: 'kitchen-and-dining--dinnerware',
  },
  {
    slug: 'teaware-and-drinkware',
    manifestName: 'Teaware & Drinkware',
    heroTitle: 'Teaware & Drinkware',
    feelingLine: 'Mornings start warmer with the right cup in hand.',
    mosaicTeaser: 'Mugs, kettles, and drinkware for daily rituals.',
    moodId: 'kitchen-and-dining--teaware-and-drinkware',
  },
  {
    slug: 'baking',
    manifestName: 'Baking',
    heroTitle: 'Baking',
    feelingLine: 'Mix, bake, and share something worth staying for.',
    mosaicTeaser: 'Trays, moulds, and tools for home bakers.',
    moodId: 'kitchen-and-dining--baking',
  },
  {
    slug: 'containers-and-carriers',
    manifestName: 'Containers & Carriers',
    heroTitle: 'Containers & Carriers',
    feelingLine: 'Pack lunches and leftovers without the mess.',
    mosaicTeaser: 'Lunch boxes, jars, and storage that seals fresh.',
    moodId: 'kitchen-and-dining--containers-and-carriers',
  },
  {
    slug: 'bar-glasses',
    manifestName: 'Bar Glasses',
    heroTitle: 'Bar Glasses',
    feelingLine: 'Raise a glass when the table fills up.',
    mosaicTeaser: 'Barware, tumblers, and glasses for gatherings.',
    moodId: 'kitchen-and-dining--bar-glasses',
  },
  {
    slug: 'kitchen-cleaning',
    manifestName: 'Kitchen Cleaning',
    heroTitle: 'Kitchen Cleaning',
    feelingLine: 'Clean counters, calm before the next meal.',
    mosaicTeaser: 'Scrubbers, cloths, and tidy-up helpers.',
    moodId: 'kitchen-and-dining--kitchen-cleaning',
  },
  {
    slug: 'kitchen-tools',
    manifestName: 'Kitchen Tools',
    heroTitle: 'Kitchen Tools',
    feelingLine: 'Small tools that make prep feel effortless.',
    mosaicTeaser: 'Peelers, graters, and everyday prep essentials.',
    moodId: 'kitchen-and-dining--kitchen-tools',
  },
  {
    slug: 'serveware',
    manifestName: 'Serveware',
    heroTitle: 'Serveware',
    feelingLine: 'Platters and bowls that make sharing feel effortless.',
    mosaicTeaser: 'Serving bowls, platters, and buffet helpers.',
    moodId: 'kitchen-and-dining--serveware',
  },
  {
    slug: 'kitchen-linen',
    manifestName: 'Kitchen Linen',
    heroTitle: 'Kitchen Linen',
    feelingLine: 'Aprons and cloths that keep the counter calm.',
    mosaicTeaser: 'Aprons, mitts, and table linens for busy kitchens.',
    moodId: 'kitchen-and-dining--kitchen-linen',
  },
];

const bySlug = new Map(KITCHEN_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function kitchenPremiumCollection(slug: string): KitchenPremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function kitchenCourseSpotlightTile(slug: string): KitchenCourseSpotlightTile | undefined {
  return KITCHEN_COURSE_SPOTLIGHT_TILES.find((t) => t.slug === slug);
}

export function kitchenFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === KITCHEN_L1_CODE && KITCHEN_PREMIUM_DESIGN.feelGoodHub === true;
}
