/**
 * Spiritual | Divine premium redesign — Phase 0 lock (copy + tokens).
 * Visual language: feel-good morning altar aligned with home page shell.
 * @see SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md (prior sanctum rollout)
 */
export const SPIRITUAL_L1_CODE = 'spiritual-divine' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const SPIRITUAL_HUB_SECTION_STACK = [
  'morning-altar-hero',
  'devotion-spotlight-duo',
  'explore-offerings-strip',
  'blessings-from-shelf-rails',
  'sacred-moments-editorial-pair',
  'signature-quiet-ritual-rail',
  'devote-with-confidence-band',
] as const;

export type SpiritualHubSectionId = (typeof SPIRITUAL_HUB_SECTION_STACK)[number];

/** Home page token mapping — spiritual hub uses shared brand shell + saffron devotion wash in art. */
export const SPIRITUAL_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary devotion highlight for toran rings and thali washes — not primary CTA. */
  devotionAccent: '#c2410c',
  devotionAccentSoft: '#ffedd5',
  ivoryWash: '#fffbf5',
} as const;

export type SpiritualDevotionSpotlightTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Primary chapter href slug. */
  hrefSlug: string;
  /** Static SVG under public/assets (Phase 2). */
  artAsset: string;
  pillLabel: string;
};

/** Devotion spotlight duo — light the corner / evening incense (Phase 2). */
export const SPIRITUAL_DEVOTION_SPOTLIGHT_DUO: readonly SpiritualDevotionSpotlightTile[] = [
  {
    slug: 'light-the-corner',
    title: 'Light the corner',
    blurb: 'Diyas, thalis, and pooja essentials that make morning feel complete.',
    hrefSlug: 'pooja-articles',
    artAsset: 'hero-spot-light-the-corner.svg',
    pillLabel: 'Devotion pick',
  },
  {
    slug: 'evening-incense',
    title: 'Evening incense',
    blurb: 'Agarbatti and fragrance that softens the room before the day ends.',
    hrefSlug: 'incense-and-fragrance',
    artAsset: 'hero-spot-evening-incense.svg',
    pillLabel: 'Devotion pick',
  },
] as const;

export type SpiritualDevotePromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Devote with confidence band — replaces generic story band on feel-good spiritual hub (Phase 5). */
export const SPIRITUAL_DEVOTE_PROMISES: readonly SpiritualDevotePromise[] = [
  {
    glyph: '🪔',
    title: 'Materials you can trust',
    body: 'Brass, stone, and fragrance notes called out before you add to cart.',
  },
  {
    glyph: '✾',
    title: 'Ritual-ready guidance',
    body: 'Sizes, sets, and corner-fit tips for everyday pooja and meditation.',
  },
  {
    glyph: '↩',
    title: 'Easy returns on every order',
    body: 'Changed your mind on a finish or fit? Returns stay simple before the next occasion.',
  },
  {
    glyph: '✓',
    title: 'Live picks from the catalogue',
    body: 'Rails and signature shelves pull from the same live spiritual inventory as search.',
  },
] as const;

export const SPIRITUAL_DEVOTE_CONFIDENCE_BAND = {
  eyebrow: 'Devote with confidence',
  title: 'Every corner deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every offering shelf.',
} as const;

/** CX12 palette — sanctum saffron for art/CSS secondary accents. */
export const SPIRITUAL_PREMIUM_DESIGN = {
  tone: 'serene',
  accent: '#c2410c',
  accentSoft: '#ffedd5',
  heroGradient: 'from-orange-100 via-white to-amber-50',
  cardGradient: 'from-orange-50/90 to-white',
  departmentFeeling: 'Saffron light, still air.',
  hubTagline: 'A quieter corner for every day',
  hubSubtitle:
    'Pooja articles to meditation essentials — ten collections for the quiet ritual that steadies the home.',
  hubTrustLine: 'Ritual-ready picks · Live catalogue shelves',
  /** Compact hub link — scrolls to the explore-offerings toran-seal strip below. */
  exploreOfferingsLinkLabel: 'Explore the offerings',
  exploreOfferingsStripAnchor: 'spiritual-offerings',
  quickStripLabel: 'Jump to a collection',
  chapterShelfEmptyTitle: 'This offering is being prepared',
  chapterShelfEmptyBody:
    'Picks for this collection are being blessed with stock — head back to Spiritual | Divine or try filters.',
  mosaicHeading: 'Morning offerings',
  mosaicSubtitle: 'Ten offerings under the arch — open one and set the corner right.',
  mosaicTilePattern: 'arch-tiles' as const,
  imagery: 'spiritual-premium-sanctum' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: SPIRITUAL_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
  /** Feel-good v2 skips mosaic + pill quick-jump (Phase 3). */
  skipHubMosaic: true as const,
  /** Toran-seal horizontal tile — not circular (beds/living), squircle (kitchen), arch (lighting), picture-frame (decor), lane-capsule (sports), or spec-chip (appliances). */
  exploreOfferingsIconShape: 'toran-seal' as const,
} as const;

/** Hub signature rail — keep ES search (catalogue truth). */
export const SPIRITUAL_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'incense',
  label: 'Quiet ritual edit',
  title: 'Incense that softens the evening',
  blurb: 'Agarbatti sticks and fragrance for prayer corners — a simple start to a calmer room.',
  ctaLabel: 'See all incense',
  phase5Merchandising: 'theme-es-search-q-incense' as const,
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const SPIRITUAL_BLESSINGS_RAILS = {
  eyebrow: 'Blessings from the shelf',
  seeAllLabel: 'See all blessings',
  secondaryEyebrow: 'More ritual-ready picks',
} as const;

export type SpiritualSacredMomentsEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  tone: 'temple' | 'stillness';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const SPIRITUAL_SACRED_MOMENTS_EDITORIAL_PAIR: readonly SpiritualSacredMomentsEditorialSpotlight[] = [
  { slug: 'mandirs-and-temple-decor', eyebrow: 'A temple corner at home', tone: 'temple' },
  { slug: 'meditation-and-wellness', eyebrow: 'Ten quiet minutes a day', tone: 'stillness' },
] as const;

export type SpiritualPremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const SPIRITUAL_PREMIUM_COLLECTIONS: SpiritualPremiumCollectionLock[] = [
  {
    slug: 'pooja-articles',
    manifestName: 'Pooja Articles',
    heroTitle: 'Pooja Articles',
    feelingLine: 'Everything the thali needs.',
    mosaicTeaser: 'Diyas, bells, and daily pooja essentials.',
    moodId: 'spiritual-divine--pooja-articles',
  },
  {
    slug: 'idols-and-figurines',
    manifestName: 'Idols & Figurines',
    heroTitle: 'Idols & Figurines',
    feelingLine: 'A presence for every alcove.',
    mosaicTeaser: 'Idols and murtis in brass and stone.',
    moodId: 'spiritual-divine--idols-and-figurines',
  },
  {
    slug: 'mandirs-and-temple-decor',
    manifestName: 'Mandirs & Temple Decor',
    heroTitle: 'Mandirs & Temple Decor',
    feelingLine: 'A temple corner at home.',
    mosaicTeaser: 'Mandirs and decor for the prayer space.',
    moodId: 'spiritual-divine--mandirs-and-temple-decor',
  },
  {
    slug: 'incense-and-fragrance',
    manifestName: 'Incense & Fragrance',
    heroTitle: 'Incense & Fragrance',
    feelingLine: 'The house exhales.',
    mosaicTeaser: 'Agarbatti, dhoop, and calm fragrance.',
    moodId: 'spiritual-divine--incense-and-fragrance',
  },
  {
    slug: 'prayer-accessories',
    manifestName: 'Prayer Accessories',
    heroTitle: 'Prayer Accessories',
    feelingLine: 'Kept close, used daily.',
    mosaicTeaser: 'Malas, asanas, and prayer companions.',
    moodId: 'spiritual-divine--prayer-accessories',
  },
  {
    slug: 'religious-books-and-media',
    manifestName: 'Religious Books & Media',
    heroTitle: 'Religious Books & Media',
    feelingLine: 'Old words, new mornings.',
    mosaicTeaser: 'Scriptures, stotras, and sacred reads.',
    moodId: 'spiritual-divine--religious-books-and-media',
  },
  {
    slug: 'vastu-and-feng-shui',
    manifestName: 'Vastu & Feng Shui',
    heroTitle: 'Vastu & Feng Shui',
    feelingLine: 'Set the house in harmony.',
    mosaicTeaser: 'Vastu and feng shui pieces for balance.',
    moodId: 'spiritual-divine--vastu-and-feng-shui',
  },
  {
    slug: 'festive-and-ritual-essentials',
    manifestName: 'Festive & Ritual Essentials',
    heroTitle: 'Festive & Ritual Essentials',
    feelingLine: 'Ready for every occasion.',
    mosaicTeaser: 'Kalash, torans, and ritual kits.',
    moodId: 'spiritual-divine--festive-and-ritual-essentials',
  },
  {
    slug: 'spiritual-jewellery',
    manifestName: 'Spiritual Jewellery',
    heroTitle: 'Spiritual Jewellery',
    feelingLine: 'Faith you can wear.',
    mosaicTeaser: 'Rudraksha, pendants, and sacred threads.',
    moodId: 'spiritual-divine--spiritual-jewellery',
  },
  {
    slug: 'meditation-and-wellness',
    manifestName: 'Meditation & Wellness',
    heroTitle: 'Meditation & Wellness',
    feelingLine: 'Ten quiet minutes a day.',
    mosaicTeaser: 'Mats, singing bowls, and stillness aids.',
    moodId: 'spiritual-divine--meditation-and-wellness',
  },
];

const bySlug = new Map(SPIRITUAL_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function spiritualPremiumCollection(slug: string): SpiritualPremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function spiritualDevotionSpotlightTile(slug: string): SpiritualDevotionSpotlightTile | undefined {
  return SPIRITUAL_DEVOTION_SPOTLIGHT_DUO.find((t) => t.slug === slug);
}

export function spiritualFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === SPIRITUAL_L1_CODE && SPIRITUAL_PREMIUM_DESIGN.feelGoodHub === true;
}
