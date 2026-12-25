/**
 * Home Décor premium redesign — Phase 0 lock (copy + tokens).
 * Visual language: feel-good curated corners aligned with home page shell.
 * @see DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md (prior gallery rollout)
 */
export const DECOR_L1_CODE = 'home-decor' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const DECOR_HUB_SECTION_STACK = [
  'style-shelf-hero',
  'frame-spotlight-duo',
  'browse-corners-strip',
  'fresh-styling-rails',
  'curated-editorial-pair',
  'signature-curated-rail',
  'style-confidence-band',
] as const;

export type DecorHubSectionId = (typeof DECOR_HUB_SECTION_STACK)[number];

/** Home page token mapping — décor hub uses shared brand shell + terracotta accent wash. */
export const DECOR_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary curated highlight for art frames and icon rings — not primary CTA. */
  curatedAccent: '#be123c',
  curatedAccentSoft: '#ffe4e6',
  creamWash: '#fff7ed',
} as const;

export type DecorFrameSpotlightTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Primary chapter href slug. */
  hrefSlug: string;
  /** Static SVG under public/assets (Phase 2). */
  artAsset: string;
  pillLabel: string;
};

/** Frame spotlight duo — dress the wall / style the surface (Phase 2). */
export const DECOR_FRAME_SPOTLIGHT_DUO: readonly DecorFrameSpotlightTile[] = [
  {
    slug: 'dress-the-wall',
    title: 'Dress the wall',
    blurb: 'Frames, mirrors, and art that finish empty walls.',
    hrefSlug: 'wall-decor',
    artAsset: 'hero-spot-dress-the-wall.svg',
    pillLabel: 'Styling pick',
  },
  {
    slug: 'style-the-surface',
    title: 'Style the surface',
    blurb: 'Vases, candles, and objects that make tables feel lived-in.',
    hrefSlug: 'tabletop-decor',
    artAsset: 'hero-spot-style-the-surface.svg',
    pillLabel: 'Styling pick',
  },
] as const;

export type DecorStylePromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Style with confidence band — replaces generic story band on feel-good décor hub (Phase 5). */
export const DECOR_STYLE_PROMISES: readonly DecorStylePromise[] = [
  {
    glyph: '🖼',
    title: 'Wall-safe guidance included',
    body: 'Mounting notes and weight limits called out before you add frames and mirrors.',
  },
  {
    glyph: '✨',
    title: 'Fragile accents, handled with care',
    body: 'Glass, ceramics, and delicate décor packed to survive the trip to your shelf.',
  },
  {
    glyph: '🎨',
    title: 'Colour truth in every photo',
    body: 'Live catalogue imagery so the blush, terracotta, or walnut you see is what arrives.',
  },
  {
    glyph: '↩',
    title: 'Easy returns on every accent',
    body: 'Changed your mind on a finish or vignette? Returns stay simple before the next corner.',
  },
] as const;

export const DECOR_STYLE_CONFIDENCE_BAND = {
  eyebrow: 'Style with confidence',
  title: 'Every corner deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every styling shelf.',
} as const;

/** CX9 palette — gallery curated for art/CSS. */
export const DECOR_PREMIUM_DESIGN = {
  tone: 'curated',
  accent: '#be123c',
  accentSoft: '#ffe4e6',
  heroGradient: 'from-rose-100 via-white to-orange-50',
  cardGradient: 'from-rose-50/90 to-white',
  departmentFeeling: 'Style the corners that tell your story.',
  hubTagline: 'Every corner deserves a story',
  hubSubtitle:
    'Wall art to festive accents — ten curated corners of finishing touches that make a house unmistakably yours.',
  hubTrustLine: 'Gallery-styled picks · Live catalogue shelves',
  /** Compact hub link — scrolls to the browse-corners icon strip below. */
  browseCornersLinkLabel: 'Browse your corners',
  browseCornersStripAnchor: 'home-decor-browse-corners',
  quickStripLabel: 'Jump to a collection',
  chapterShelfEmptyTitle: 'This exhibit is being rehung',
  chapterShelfEmptyBody:
    'Picks for this collection are being framed — head back to Home Décor or try filters.',
  mosaicHeading: 'The exhibits',
  mosaicSubtitle: 'Ten framed collections — step up to any exhibit and take the styling home.',
  mosaicTilePattern: 'framed-tiles' as const,
  imagery: 'decor-premium-gallery' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: DECOR_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
  /** Feel-good v2 skips mosaic + pill quick-jump (Phase 3). */
  skipHubMosaic: true as const,
  /** Picture-frame portrait icon tile — not circular (beds/living), squircle (kitchen), or lantern-arch (lighting). */
  browseCornersIconShape: 'picture-frame' as const,
} as const;

/** Hub signature rail — keep ES search (catalogue truth). */
export const DECOR_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'decor',
  label: 'Curated edit',
  title: 'Pieces that pull a room together',
  blurb: 'Planters, mirrors, candles, and quiet accents — small choices that do the big styling work.',
  ctaLabel: 'See all décor picks',
  phase5Merchandising: 'theme-es-search-q-decor' as const,
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const DECOR_FRESH_STYLING_RAILS = {
  eyebrow: 'Fresh styling picks',
  seeAllLabel: 'See all picks',
  secondaryEyebrow: 'More finishing touches',
} as const;

export type DecorCuratedEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  tone: 'wall' | 'vessel';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const DECOR_CURATED_EDITORIAL_PAIR: readonly DecorCuratedEditorialSpotlight[] = [
  { slug: 'wall-decor', eyebrow: 'Blank walls, waiting', tone: 'wall' },
  { slug: 'vases-and-planters', eyebrow: 'Every stem deserves a stage', tone: 'vessel' },
] as const;

export type DecorPremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const DECOR_PREMIUM_COLLECTIONS: DecorPremiumCollectionLock[] = [
  {
    slug: 'wall-decor',
    manifestName: 'Wall Decor',
    heroTitle: 'Wall Decor',
    feelingLine: 'Blank walls are just waiting.',
    mosaicTeaser: 'Frames, art, and accents that dress the walls.',
    moodId: 'home-decor--wall-decor',
  },
  {
    slug: 'clocks-and-mirrors',
    manifestName: 'Clocks & Mirrors',
    heroTitle: 'Clocks & Mirrors',
    feelingLine: 'Time and light, beautifully held.',
    mosaicTeaser: 'Wall clocks and mirrors that open up rooms.',
    moodId: 'home-decor--clocks-and-mirrors',
  },
  {
    slug: 'candles-and-fragrance',
    manifestName: 'Candles & Fragrance',
    heroTitle: 'Candles & Fragrance',
    feelingLine: 'A room you can smell before you see.',
    mosaicTeaser: 'Candles and diffusers for warm, scented corners.',
    moodId: 'home-decor--candles-and-fragrance',
  },
  {
    slug: 'artificial-plants-and-flowers',
    manifestName: 'Artificial Plants & Flowers',
    heroTitle: 'Artificial Plants & Flowers',
    feelingLine: 'Forever green, zero watering.',
    mosaicTeaser: 'Faux greens and blooms that never wilt.',
    moodId: 'home-decor--artificial-plants-and-flowers',
  },
  {
    slug: 'vases-and-planters',
    manifestName: 'Vases & Planters',
    heroTitle: 'Vases & Planters',
    feelingLine: 'Every stem deserves a stage.',
    mosaicTeaser: 'Vases and planters that hold the arrangement.',
    moodId: 'home-decor--vases-and-planters',
  },
  {
    slug: 'tabletop-decor',
    manifestName: 'Tabletop Decor',
    heroTitle: 'Tabletop Decor',
    feelingLine: 'Little objects, big character.',
    mosaicTeaser: 'Figurines and trays that style every surface.',
    moodId: 'home-decor--tabletop-decor',
  },
  {
    slug: 'festive-decor',
    manifestName: 'Festive Decor',
    heroTitle: 'Festive Decor',
    feelingLine: 'Keep the celebration ready.',
    mosaicTeaser: 'Torans, lights, and accents for festive days.',
    moodId: 'home-decor--festive-decor',
  },
  {
    slug: 'soft-decor-accents',
    manifestName: 'Soft Decor Accents',
    heroTitle: 'Soft Decor Accents',
    feelingLine: 'Texture is the quiet decorator.',
    mosaicTeaser: 'Throws and accents that soften the room.',
    moodId: 'home-decor--soft-decor-accents',
  },
  {
    slug: 'decorative-storage',
    manifestName: 'Decorative Storage',
    heroTitle: 'Decorative Storage',
    feelingLine: 'Hide the mess, show the style.',
    mosaicTeaser: 'Baskets and boxes too pretty to hide.',
    moodId: 'home-decor--decorative-storage',
  },
  {
    slug: 'garden-decor',
    manifestName: 'Garden Decor',
    heroTitle: 'Garden Decor',
    feelingLine: 'The garden dresses up too.',
    mosaicTeaser: 'Planters, statues, and lights for outdoor corners.',
    moodId: 'home-decor--garden-decor',
  },
];

const bySlug = new Map(DECOR_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function decorPremiumCollection(slug: string): DecorPremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function decorFrameSpotlightTile(slug: string): DecorFrameSpotlightTile | undefined {
  return DECOR_FRAME_SPOTLIGHT_DUO.find((t) => t.slug === slug);
}

export function decorFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === DECOR_L1_CODE && DECOR_PREMIUM_DESIGN.feelGoodHub === true;
}
