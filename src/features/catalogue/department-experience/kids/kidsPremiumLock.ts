/**
 * Kids premium redesign — Phase 0 feel-good lock (copy + tokens).
 * Visual language: feel-good playroom panorama aligned with home page shell.
 * @see KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see KIDS-PREMIUM-EXPERIENCE-PLAN.md (prior playful storybook rollout)
 */
export const KIDS_L1_CODE = 'kids-exclusive' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const KIDS_HUB_SECTION_STACK = [
  'playroom-panorama-hero',
  'story-spread-spotlight-duo',
  'bubble-trail-chapter-strip',
  'wonder-forward-rails',
  'little-moments-editorial-pair',
  'signature-little-world-rail',
  'growing-with-confidence-band',
] as const;

export type KidsHubSectionId = (typeof KIDS_HUB_SECTION_STACK)[number];

/** Home page token mapping — kids hub uses shared brand shell + coral/sky wash in art. */
export const KIDS_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary wonder highlight for bubble rings and play washes — not primary CTA. */
  wonderAccent: '#e8590c',
  wonderAccentSoft: '#ffedd5',
  skyWash: '#e0f2fe',
} as const;

export type KidsStorySpreadSpotlightTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Primary chapter href slug. */
  hrefSlug: string;
  /** Static SVG under public/assets (Phase 2). */
  artAsset: string;
  pillLabel: string;
};

/** Story-spread spotlight duo — snuggle corner / creative play (Phase 2). */
export const KIDS_STORY_SPREAD_SPOTLIGHT_DUO: readonly KidsStorySpreadSpotlightTile[] = [
  {
    slug: 'snuggle-corner',
    title: 'Snuggle corner',
    blurb: 'Soft toys and bedding that turn nap time into a favourite ritual.',
    hrefSlug: 'soft-toys',
    artAsset: 'hero-spot-snuggle-corner.svg',
    pillLabel: 'Story pick',
  },
  {
    slug: 'creative-play',
    title: 'Creative play',
    blurb: 'Blocks, puzzles, and learning toys that grow with curious minds.',
    hrefSlug: 'learning-and-play',
    artAsset: 'hero-spot-creative-play.svg',
    pillLabel: 'Story pick',
  },
] as const;

export type KidsGrowingPromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Growing with confidence band — replaces generic story band on feel-good kids hub (Phase 5). */
export const KIDS_GROWING_PROMISES: readonly KidsGrowingPromise[] = [
  {
    glyph: '🎯',
    title: 'Age-fit guidance upfront',
    body: 'Sizing bands and age notes called out before you add to cart — less guesswork for parents.',
  },
  {
    glyph: '🧸',
    title: 'Gentle materials you can trust',
    body: 'Soft fabrics and kid-safe finishes for toys, bedding, and everyday little-world essentials.',
  },
  {
    glyph: '🛡',
    title: 'Safety called out clearly',
    body: 'Safety standards and usage notes where the catalogue supplies them — no surprises at checkout.',
  },
  {
    glyph: '↩',
    title: 'Easy returns on every order',
    body: 'Changed your mind on a colour or fit? Returns stay simple before the next growth spurt.',
  },
] as const;

export const KIDS_GROWING_CONFIDENCE_BAND = {
  eyebrow: 'Growing with confidence',
  title: 'Every little shelf deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every kids collection.',
} as const;

/** CX0 palette — coral + sky for art/CSS secondary accents on feel-good branch. */
export const KIDS_PREMIUM_DESIGN = {
  tone: 'playful',
  accent: '#e8590c',
  accentSoft: '#ffedd5',
  heroGradient: 'from-orange-100 via-white to-sky-50',
  cardGradient: 'from-orange-50/90 to-white',
  departmentFeeling: 'Playful coral/sky, rounded storybook wonder.',
  hubTagline: 'Every little world, ready to grow',
  hubSubtitle:
    'From soft toys to learning corners — ten collections that turn everyday moments into little adventures.',
  hubTrustLine: 'Curated little-world shelves · Live catalogue picks',
  /** Compact hub link — scrolls to the bubble-trail chapter strip below. */
  storyTrailLinkLabel: 'Follow the story trail',
  storyTrailStripAnchor: 'kids-story-trail',
  quickStripLabel: 'Jump to a collection',
  chapterShelfEmptyTitle: "We're refreshing this shelf",
  chapterShelfEmptyBody:
    'Products for this collection are being updated — browse the department hub or try filters.',
  mosaicHeading: 'Turn the page',
  mosaicSubtitle: 'Ten chapters of wonder — open one and follow the story.',
  mosaicTilePattern: 'storybook-chapter' as const,
  imagery: 'kids-premium-play' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: KIDS_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
  /** Feel-good v2 skips mosaic + pill quick-jump (Phase 3). */
  skipHubMosaic: true as const,
  /** Speech-bubble horizontal tile — not circular (beds/living), doorway (furniture), squircle (kitchen), lantern arch (lighting), picture-frame (decor), lane-capsule (sports), spec-chip (appliances), toran-seal (spiritual), or signal-node (electronics). */
  chapterIconShape: 'speech-bubble' as const,
} as const;

/** Hub signature rail — keep ES search (merchandising lock). */
export const KIDS_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'kids',
  label: 'The little world edit',
  title: 'Little-world favourites the whole family reaches for',
  blurb:
    'Soft toys, bedding, and everyday kids essentials — pulled live from catalogue search.',
  ctaLabel: 'See all kids picks',
  phase5Merchandising: 'theme-es-search-q-kids' as const,
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const KIDS_WONDER_FORWARD_RAILS = {
  eyebrow: 'Wonder-forward picks',
  seeAllLabel: 'See all picks',
  secondaryEyebrow: 'More little-world edits',
} as const;

export type KidsLittleMomentsEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  tone: 'snuggle' | 'play';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const KIDS_LITTLE_MOMENTS_EDITORIAL_PAIR: readonly KidsLittleMomentsEditorialSpotlight[] = [
  { slug: 'soft-toys', eyebrow: 'Huggable favourites', tone: 'snuggle' },
  { slug: 'learning-and-play', eyebrow: 'Curious corners', tone: 'play' },
] as const;

export type KidsPremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const KIDS_PREMIUM_COLLECTIONS: KidsPremiumCollectionLock[] = [
  {
    slug: 'kids-furniture',
    manifestName: 'Kids Furniture',
    heroTitle: 'Kids Furniture',
    feelingLine: 'Sized right for growing rooms.',
    mosaicTeaser: 'Chairs, desks, and tables built for little learners.',
    moodId: 'kids-exclusive--kids-furniture',
  },
  {
    slug: 'soft-toys',
    manifestName: 'Soft Toys',
    heroTitle: 'Soft Toys',
    feelingLine: 'Huggable friends for nap time and play.',
    mosaicTeaser: 'Plush pals that survive cuddles and adventures.',
    moodId: 'kids-exclusive--soft-toys',
  },
  {
    slug: 'kids-tableware',
    manifestName: 'Kids Tableware',
    heroTitle: 'Kids Tableware',
    feelingLine: 'Mealtime made less messy.',
    mosaicTeaser: 'Plates, cups, and sets sized for small hands.',
    moodId: 'kids-exclusive--kids-tableware',
  },
  {
    slug: 'kids-storage',
    manifestName: 'Kids Storage',
    heroTitle: 'Kids Storage',
    feelingLine: 'Tidy rooms, happy mornings.',
    mosaicTeaser: 'Bins, organisers, and shelves that tame toy chaos.',
    moodId: 'kids-exclusive--kids-storage',
  },
  {
    slug: 'kids-room-decor',
    manifestName: 'Kids Room Decor',
    heroTitle: 'Kids Room Decor',
    feelingLine: 'Walls and corners with personality.',
    mosaicTeaser: 'Decals, lights, and accents that spark imagination.',
    moodId: 'kids-exclusive--kids-room-decor',
  },
  {
    slug: 'baby-care',
    manifestName: 'Baby Care',
    heroTitle: 'Baby Care',
    feelingLine: 'Gentle essentials for the earliest days.',
    mosaicTeaser: 'Feeding, bathing, and care picks parents trust.',
    moodId: 'kids-exclusive--baby-care',
  },
  {
    slug: 'kids-safety',
    manifestName: 'Kids Safety',
    heroTitle: 'Kids Safety',
    feelingLine: 'Peace of mind in every corner.',
    mosaicTeaser: 'Gates, locks, and guards for curious explorers.',
    moodId: 'kids-exclusive--kids-safety',
  },
  {
    slug: 'kids-clothing-accessories',
    manifestName: 'Kids Clothing Accessories',
    heroTitle: 'Kids Clothing Accessories',
    feelingLine: 'Small details, big smiles.',
    mosaicTeaser: 'Bags, hair clips, and add-ons for everyday outfits.',
    moodId: 'kids-exclusive--kids-clothing-accessories',
  },
  {
    slug: 'learning-and-play',
    manifestName: 'Learning & Play',
    heroTitle: 'Learning & Play',
    feelingLine: 'Curious minds, hands-on fun.',
    mosaicTeaser: 'Puzzles, books, and STEM toys that grow with them.',
    moodId: 'kids-exclusive--learning-and-play',
  },
  {
    slug: 'kids-bedding',
    manifestName: 'Kids Bedding',
    heroTitle: 'Kids Bedding',
    feelingLine: 'Dreamy nights in soft layers.',
    mosaicTeaser: 'Sheets, comforters, and sets for cosy sleep.',
    moodId: 'kids-exclusive--kids-bedding',
  },
];

const bySlug = new Map(KIDS_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function kidsPremiumCollection(slug: string): KidsPremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function kidsStorySpreadSpotlightTile(slug: string): KidsStorySpreadSpotlightTile | undefined {
  return KIDS_STORY_SPREAD_SPOTLIGHT_DUO.find((t) => t.slug === slug);
}

export function kidsFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === KIDS_L1_CODE && KIDS_PREMIUM_DESIGN.feelGoodHub === true;
}
