/**
 * Sports & Fitness premium redesign — Phase 0 lock (copy + tokens).
 * Visual language: feel-good active motion aligned with home page shell.
 * @see SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md (prior stadium rollout)
 */
export const SPORTS_L1_CODE = 'sports-and-fitness' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const SPORTS_HUB_SECTION_STACK = [
  'warm-up-track-hero',
  'play-spotlight-duo',
  'pick-your-gear-strip',
  'fresh-field-rails',
  'match-day-editorial-pair',
  'signature-game-day-rail',
  'move-confidence-band',
] as const;

export type SportsHubSectionId = (typeof SPORTS_HUB_SECTION_STACK)[number];

/** Home page token mapping — sports hub uses shared brand shell + teal active wash. */
export const SPORTS_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary active highlight for shield badges and lane capsules — not primary CTA. */
  activeAccent: '#0d9488',
  activeAccentSoft: '#ccfbf1',
  limeWash: '#ecfccb',
} as const;

export type SportsPlaySpotlightTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Primary chapter href slug. */
  hrefSlug: string;
  /** Static SVG under public/assets (Phase 2). */
  artAsset: string;
  pillLabel: string;
};

/** Play spotlight duo — train at home / rally ready (Phase 2). */
export const SPORTS_PLAY_SPOTLIGHT_DUO: readonly SportsPlaySpotlightTile[] = [
  {
    slug: 'train-at-home',
    title: 'Train at home',
    blurb: 'Mats, bands, and weights for sessions that fit your schedule.',
    hrefSlug: 'fitness-and-yoga',
    artAsset: 'hero-spot-train-at-home.svg',
    pillLabel: 'Play pick',
  },
  {
    slug: 'rally-ready',
    title: 'Rally ready',
    blurb: 'Rackets and court gear for quick backyard matches.',
    hrefSlug: 'racket-sports',
    artAsset: 'hero-spot-rally-ready.svg',
    pillLabel: 'Play pick',
  },
] as const;

export type SportsMovePromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Move with confidence band — replaces generic story band on feel-good sports hub (Phase 5). */
export const SPORTS_MOVE_PROMISES: readonly SportsMovePromise[] = [
  {
    glyph: '📏',
    title: 'Size and fit, spelled out',
    body: 'Shoe sizes, racket specs, and apparel notes called out before you add to cart.',
  },
  {
    glyph: '💪',
    title: 'Gear built to take a beating',
    body: 'Durable mats, guards, and accessories packed for real home sessions and match days.',
  },
  {
    glyph: '↩',
    title: 'Easy returns on every order',
    body: 'Changed your mind on a fit or finish? Returns stay simple before the next game.',
  },
  {
    glyph: '✓',
    title: 'Live picks from the catalogue',
    body: 'Rails and signature shelves pull from the same live sports inventory as search.',
  },
] as const;

export const SPORTS_MOVE_CONFIDENCE_BAND = {
  eyebrow: 'Move with confidence',
  title: 'Every match deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every gear shelf.',
} as const;

/** CX10 palette — stadium active for art/CSS. */
export const SPORTS_PREMIUM_DESIGN = {
  tone: 'active',
  accent: '#0d9488',
  accentSoft: '#ccfbf1',
  heroGradient: 'from-teal-100 via-white to-lime-50',
  cardGradient: 'from-teal-50/90 to-white',
  departmentFeeling: 'Your next win starts at home.',
  hubTagline: 'Built for your next personal best',
  hubSubtitle:
    'Yoga mats to racket sets — ten collections that say game on and get the whole house off the sofa.',
  hubTrustLine: 'Match-ready picks · Live catalogue shelves',
  /** Compact hub link — scrolls to the pick-your-gear icon strip below. */
  pickYourGearLinkLabel: 'Pick your gear',
  pickYourGearStripAnchor: 'sports-pick-your-gear',
  quickStripLabel: 'Jump to a collection',
  chapterShelfEmptyTitle: 'This lane is still warming up',
  chapterShelfEmptyBody:
    'Picks for this collection are still training — head back to Sports & Fitness or try filters.',
  mosaicHeading: 'Pick your lane',
  mosaicSubtitle: 'Ten lanes of sport and sweat — line up in one and go.',
  mosaicTilePattern: 'track-lanes' as const,
  imagery: 'sports-premium-stadium' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: SPORTS_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
  /** Feel-good v2 skips mosaic + pill quick-jump (Phase 3). */
  skipHubMosaic: true as const,
  /** Lane-capsule horizontal icon tile — not circular (beds/living), squircle (kitchen), arch (lighting), or picture-frame (decor). */
  pickYourGearIconShape: 'lane-capsule' as const,
} as const;

/** Hub signature rail — keep ES search (catalogue truth). */
export const SPORTS_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'badminton',
  label: 'Game day edit',
  title: 'Racket sets that start backyard rivalries',
  blurb: 'Grab-and-go badminton sets and court-ready gear — the fastest way to turn an evening into a match.',
  ctaLabel: 'See all racket sets',
  phase5Merchandising: 'theme-es-search-q-badminton' as const,
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const SPORTS_FRESH_FIELD_RAILS = {
  eyebrow: 'Fresh from the field',
  seeAllLabel: 'See all picks',
  secondaryEyebrow: 'More match-ready picks',
} as const;

export type SportsMatchDayEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  tone: 'mat' | 'court';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const SPORTS_MATCH_DAY_EDITORIAL_PAIR: readonly SportsMatchDayEditorialSpotlight[] = [
  { slug: 'fitness-and-yoga', eyebrow: 'Stronger than yesterday', tone: 'mat' },
  { slug: 'racket-sports', eyebrow: 'Rallies that go long', tone: 'court' },
] as const;

export type SportsPremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const SPORTS_PREMIUM_COLLECTIONS: SportsPremiumCollectionLock[] = [
  {
    slug: 'outdoor-and-adventure',
    manifestName: 'Outdoor & Adventure',
    heroTitle: 'Outdoor & Adventure',
    feelingLine: 'The weekend starts outside.',
    mosaicTeaser: 'Tents, gear, and kit for open-air plans.',
    moodId: 'sports-and-fitness--outdoor-and-adventure',
  },
  {
    slug: 'fitness-and-yoga',
    manifestName: 'Fitness & Yoga',
    heroTitle: 'Fitness & Yoga',
    feelingLine: 'Stronger than yesterday.',
    mosaicTeaser: 'Mats, weights, and bands for home sessions.',
    moodId: 'sports-and-fitness--fitness-and-yoga',
  },
  {
    slug: 'team-sports',
    manifestName: 'Team Sports',
    heroTitle: 'Team Sports',
    feelingLine: 'Bring the whole squad.',
    mosaicTeaser: 'Cricket, football, and gear for full teams.',
    moodId: 'sports-and-fitness--team-sports',
  },
  {
    slug: 'racket-sports',
    manifestName: 'Racket Sports',
    heroTitle: 'Racket Sports',
    feelingLine: 'Rallies that go long.',
    mosaicTeaser: 'Badminton, tennis, and TT for quick matches.',
    moodId: 'sports-and-fitness--racket-sports',
  },
  {
    slug: 'indoor-games',
    manifestName: 'Indoor Games',
    heroTitle: 'Indoor Games',
    feelingLine: 'Rainy days, big wins.',
    mosaicTeaser: 'Carrom, chess, and games for the living room.',
    moodId: 'sports-and-fitness--indoor-games',
  },
  {
    slug: 'water-sports',
    manifestName: 'Water Sports',
    heroTitle: 'Water Sports',
    feelingLine: 'Dive in, cool off.',
    mosaicTeaser: 'Swim and pool gear for water days.',
    moodId: 'sports-and-fitness--water-sports',
  },
  {
    slug: 'cycling',
    manifestName: 'Cycling',
    heroTitle: 'Cycling',
    feelingLine: 'Two wheels, open roads.',
    mosaicTeaser: 'Cycles and accessories for daily rides.',
    moodId: 'sports-and-fitness--cycling',
  },
  {
    slug: 'sports-shoes',
    manifestName: 'Sports Shoes',
    heroTitle: 'Sports Shoes',
    feelingLine: 'Fast starts from the ground up.',
    mosaicTeaser: 'Running, training, and court shoes.',
    moodId: 'sports-and-fitness--sports-shoes',
  },
  {
    slug: 'sports-apparel',
    manifestName: 'Sports Apparel',
    heroTitle: 'Sports Apparel',
    feelingLine: 'Dress for the win.',
    mosaicTeaser: 'Tees, track pants, and kits that move.',
    moodId: 'sports-and-fitness--sports-apparel',
  },
  {
    slug: 'sports-accessories',
    manifestName: 'Sports Accessories',
    heroTitle: 'Sports Accessories',
    feelingLine: 'The small gear that wins games.',
    mosaicTeaser: 'Bottles, bags, and guards for match day.',
    moodId: 'sports-and-fitness--sports-accessories',
  },
];

const bySlug = new Map(SPORTS_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function sportsPremiumCollection(slug: string): SportsPremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function sportsPlaySpotlightTile(slug: string): SportsPlaySpotlightTile | undefined {
  return SPORTS_PLAY_SPOTLIGHT_DUO.find((t) => t.slug === slug);
}

export function sportsFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === SPORTS_L1_CODE && SPORTS_PREMIUM_DESIGN.feelGoodHub === true;
}
