/**
 * Home & Living — Furnishings premium redesign — Phase 0 lock (copy + tokens).
 * Visual language: feel-good everyday spa aligned with home page shell.
 * @see LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md (prior linen rollout)
 */
export const LIVING_L1_CODE = 'home-and-living-furnishings' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const LIVING_HUB_SECTION_STACK = [
  'spa-hero-grid',
  'quick-layer-strip',
  'everyday-picks-rails',
  'layer-editorial-pair',
  'signature-spa-rail',
  'layer-confidence-band',
] as const;

export type LivingHubSectionId = (typeof LIVING_HUB_SECTION_STACK)[number];

/** Home page token mapping — living hub uses shared brand shell + spa accent wash. */
export const LIVING_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary spa highlight for art frames and icon rings — not primary CTA. */
  spaAccent: '#0f766e',
  spaAccentSoft: '#ccfbf1',
  spaCream: '#fdfbf7',
} as const;

export type LivingSpaHeroSideTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Static SVG under public/assets (Phase 1). */
  artAsset: string;
};

/** Hero grid side promos — bath linen + bedding (Phase 1 LinenHero v2). */
export const LIVING_SPA_HERO_SIDE_TILES: readonly LivingSpaHeroSideTile[] = [
  {
    slug: 'bath-linen',
    title: 'Bath linen',
    blurb: 'Soft towels and wraps that feel like a quiet spa morning.',
    artAsset: 'hero-side-bath-linen.svg',
  },
  {
    slug: 'bedding',
    title: 'Bedding',
    blurb: 'Crisp layers you sink into at the end of a long day.',
    artAsset: 'hero-side-bedding.svg',
  },
] as const;

export type LivingRestPromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Layer with confidence band — replaces generic story band on feel-good living hub (Phase 5). */
export const LIVING_REST_PROMISES: readonly LivingRestPromise[] = [
  {
    glyph: '🧺',
    title: 'Soft goods, handled with care',
    body: 'Bulky linens and textiles delivered neatly — not crammed at the door.',
  },
  {
    glyph: '🌿',
    title: 'Layers you can trust',
    body: 'Live catalogue picks for bath, bed, and home — chosen for everyday comfort.',
  },
  {
    glyph: '↩',
    title: 'Easy returns',
    body: 'Changed your mind on a colour or weave? Returns stay simple and stress-free.',
  },
  {
    glyph: '✓',
    title: 'Home-ready support',
    body: 'Questions on sizes, fabrics, or fit? Help is a tap away before you unbox.',
  },
] as const;

export const LIVING_LAYER_CONFIDENCE_BAND = {
  eyebrow: 'Layer with confidence',
  title: 'Everyday spa at home',
  blurb: 'The same feel-good standards you expect on home — applied to every textile shelf.',
} as const;

/** CX6 palette — linen daylight spa for art/CSS. */
export const LIVING_PREMIUM_DESIGN = {
  tone: 'linen',
  accent: '#0f766e',
  accentSoft: '#ccfbf1',
  accentCream: '#fdfbf7',
  heroGradient: 'from-teal-50 via-white to-stone-50',
  cardGradient: 'from-teal-50/90 to-white',
  departmentFeeling: 'Layer into something softer.',
  hubTagline: 'Everyday spa at home',
  hubSubtitle:
    'Bedding, bath linen, cushions, and calm home layers — ten collections built for breathable comfort.',
  hubTrustLine: 'Live catalogue layers · Soft-goods shelves',
  /** Compact hub link — scrolls to the chapter icon strip below. */
  chooseLayersLinkLabel: 'Choose your layers',
  quickStripLabel: 'Jump to a layer',
  chapterShelfEmptyTitle: 'This shelf is being refreshed',
  chapterShelfEmptyBody:
    'Picks for this collection are being updated — return to Home & Living or try filters.',
  imagery: 'living-premium-linen' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: LIVING_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
  /** Feel-good v2 skips mosaic + pill quick-jump (Phase 3). */
  skipHubMosaic: true as const,
} as const;

/** Hub signature rail — keep ES search (catalogue truth). */
export const LIVING_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'bath',
  label: 'Spa edit',
  title: 'Pieces that make every room feel calmer',
  blurb:
    'Towels, cushions, curtains, and woven layers — start where comfort meets everyday living.',
  ctaLabel: 'See all spa picks',
  phase5Merchandising: 'theme-es-search-q-bath' as const,
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const LIVING_EVERYDAY_PICKS_RAILS = {
  eyebrow: 'Everyday picks',
  seeAllLabel: 'See all picks',
} as const;

export type LivingLayerEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  /** Home CategorySpotlightPair overlay tone. */
  tone: 'spa' | 'layer';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const LIVING_LAYER_EDITORIAL_PAIR: readonly LivingLayerEditorialSpotlight[] = [
  { slug: 'bath-linen', eyebrow: 'Spa calm', tone: 'spa' },
  { slug: 'rugs-and-carpets', eyebrow: 'Ground your room', tone: 'layer' },
] as const;

export type LivingPremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const LIVING_PREMIUM_COLLECTIONS: LivingPremiumCollectionLock[] = [
  {
    slug: 'bedding',
    manifestName: 'Bedding',
    heroTitle: 'Bedding',
    feelingLine: 'Crisp sheets and cosy layers for better nights.',
    mosaicTeaser: 'Duvets, sheets, and quilt covers in calm weaves.',
    moodId: 'home-and-living-furnishings--bedding',
  },
  {
    slug: 'bath-linen',
    manifestName: 'Bath Linen',
    heroTitle: 'Bath Linen',
    feelingLine: 'Soft towels that feel like a quiet spa morning.',
    mosaicTeaser: 'Bath towels, hand towels, and wrap-around comfort.',
    moodId: 'home-and-living-furnishings--bath-linen',
  },
  {
    slug: 'curtains-and-window',
    manifestName: 'Curtains & Window',
    heroTitle: 'Curtains & Window',
    feelingLine: 'Filter the light; frame the view.',
    mosaicTeaser: 'Sheers, blackout panels, and window dressings.',
    moodId: 'home-and-living-furnishings--curtains-and-window',
  },
  {
    slug: 'cushions-and-covers',
    manifestName: 'Cushions & Covers',
    heroTitle: 'Cushions & Covers',
    feelingLine: 'A soft landing on every seat.',
    mosaicTeaser: 'Cushions, throws, and slip covers for easy refresh.',
    moodId: 'home-and-living-furnishings--cushions-and-covers',
  },
  {
    slug: 'rugs-and-carpets',
    manifestName: 'Rugs & Carpets',
    heroTitle: 'Rugs & Carpets',
    feelingLine: 'Warmth underfoot, calm under everything.',
    mosaicTeaser: 'Area rugs, runners, and woven floor layers.',
    moodId: 'home-and-living-furnishings--rugs-and-carpets',
  },
  {
    slug: 'bathroom-accessories',
    manifestName: 'Bathroom Accessories',
    heroTitle: 'Bathroom Accessories',
    feelingLine: 'Small details that keep the bath serene.',
    mosaicTeaser: 'Trays, dispensers, and finishing spa touches.',
    moodId: 'home-and-living-furnishings--bathroom-accessories',
  },
  {
    slug: 'storage-and-organization',
    manifestName: 'Storage & Organization',
    heroTitle: 'Storage & Organization',
    feelingLine: 'Tidy rooms, calmer mornings.',
    mosaicTeaser: 'Baskets, bins, and closet helpers that hide the clutter.',
    moodId: 'home-and-living-furnishings--storage-and-organization',
  },
  {
    slug: 'hardware-and-fittings',
    manifestName: 'Hardware & Fittings',
    heroTitle: 'Hardware & Fittings',
    feelingLine: 'Quiet hinges and handles that hold steady.',
    mosaicTeaser: 'Curtain rods, hooks, and home hardware that lasts.',
    moodId: 'home-and-living-furnishings--hardware-and-fittings',
  },
  {
    slug: 'table-linen',
    manifestName: 'Table Linen',
    heroTitle: 'Table Linen',
    feelingLine: 'Set the table; set the mood.',
    mosaicTeaser: 'Tablecloths, napkins, and runners for everyday meals.',
    moodId: 'home-and-living-furnishings--table-linen',
  },
  {
    slug: 'laundry-and-utility',
    manifestName: 'Laundry & Utility',
    heroTitle: 'Laundry & Utility',
    feelingLine: 'Wash-day helpers that keep fabrics fresh.',
    mosaicTeaser: 'Hampers, drying racks, and utility layers.',
    moodId: 'home-and-living-furnishings--laundry-and-utility',
  },
];

const bySlug = new Map(LIVING_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function livingPremiumCollection(slug: string): LivingPremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function livingSpaHeroSideTile(slug: string): LivingSpaHeroSideTile | undefined {
  return LIVING_SPA_HERO_SIDE_TILES.find((t) => t.slug === slug);
}

export function livingFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === LIVING_L1_CODE && LIVING_PREMIUM_DESIGN.feelGoodHub === true;
}
