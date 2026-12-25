/**
 * Lighting premium redesign — Phase 0 lock (copy + tokens).
 * Visual language: feel-good twilight glow aligned with home page shell.
 * @see LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 * @see DEPARTMENT-PREMIUM-ROLLOUT-PLAN.md (prior glow rollout)
 */
export const LIGHTING_L1_CODE = 'lighting' as const;

/** Approved hub section stack — implement top → bottom in Phase 1+. */
export const LIGHTING_HUB_SECTION_STACK = [
  'switch-on-hero',
  'ambient-beam-duo',
  'choose-glow-strip',
  'first-light-rails',
  'ambient-editorial-pair',
  'signature-glow-rail',
  'light-confidence-band',
] as const;

export type LightingHubSectionId = (typeof LIGHTING_HUB_SECTION_STACK)[number];

/** Home page token mapping — lighting hub uses shared brand shell + twilight accent wash. */
export const LIGHTING_HOME_ALIGNMENT = {
  hubVersion: 'feel-good-v2' as const,
  pageCanvas: '#eaeded',
  primaryCtaToken: 'var(--brand-accent)',
  primaryCtaDarkToken: 'var(--brand-accent-dark)',
  linkToken: 'var(--brand-link)',
  cardShellClass: 'rounded-sm bg-white shadow-sm ring-1 ring-black/5',
  sectionEyebrowToken: 'var(--brand-accent)',
  /** Secondary glow highlight for art frames and icon rings — not primary CTA. */
  glowAccent: '#d97706',
  glowAccentSoft: '#fef3c7',
  glowCream: '#fffbeb',
  twilightEdge: '#818cf8',
} as const;

export type LightingAmbientBeamTile = {
  slug: string;
  title: string;
  blurb: string;
  /** Primary chapter href slug. */
  hrefSlug: string;
  /** Static SVG under public/assets (Phase 2). */
  artAsset: string;
  pillLabel: string;
};

/** Ambient beam duo — fill the room / focus the corner (Phase 2). */
export const LIGHTING_AMBIENT_BEAM_DUO: readonly LightingAmbientBeamTile[] = [
  {
    slug: 'fill-the-room',
    title: 'Fill the room',
    blurb: 'Ceiling washes, pendants, and chandeliers that lift the whole space.',
    hrefSlug: 'ceiling-lights',
    artAsset: 'hero-spot-fill-the-room.svg',
    pillLabel: 'Mood pick',
  },
  {
    slug: 'focus-the-corner',
    title: 'Focus the corner',
    blurb: 'Table and floor lamps that warm the spots where evenings linger.',
    hrefSlug: 'table-lamps',
    artAsset: 'hero-spot-focus-the-corner.svg',
    pillLabel: 'Mood pick',
  },
] as const;

export type LightingLightPromise = {
  glyph: string;
  title: string;
  body: string;
};

/** Light with confidence band — replaces generic story band on feel-good lighting hub (Phase 5). */
export const LIGHTING_LIGHT_PROMISES: readonly LightingLightPromise[] = [
  {
    glyph: '💡',
    title: 'Bulb fit, spelled out',
    body: 'Base types, wattage, and colour temperature called out before you add to cart.',
  },
  {
    glyph: '🕯',
    title: 'Fragile glass, handled with care',
    body: 'Shades, bulbs, and delicate fixtures packed to survive the trip to your switch.',
  },
  {
    glyph: '⚡',
    title: 'Wattage you can trust',
    body: 'Live catalogue specs so the glow you expect is the glow you get.',
  },
  {
    glyph: '↩',
    title: 'Easy returns on every glow',
    body: 'Changed your mind on a finish or fixture? Returns stay simple before the next mood.',
  },
] as const;

export const LIGHTING_LIGHT_CONFIDENCE_BAND = {
  eyebrow: 'Light with confidence',
  title: 'Every switch deserves a clear answer',
  blurb: 'The same feel-good standards you expect on home — applied to every lighting shelf.',
} as const;

/** CX8 palette — glow twilight for art/CSS. */
export const LIGHTING_PREMIUM_DESIGN = {
  tone: 'glow',
  accent: '#d97706',
  accentSoft: '#fef3c7',
  heroGradient: 'from-amber-50 via-white to-violet-50',
  cardGradient: 'from-amber-50/90 to-white',
  departmentFeeling: 'Switch on the mood.',
  hubTagline: 'Set the mood, one glow at a time',
  hubSubtitle:
    'Chandeliers to fairy lights — ten collections that turn switches into moods and rooms into glow.',
  hubTrustLine: 'Warm-light picks · Live catalogue shelves',
  /** Compact hub link — scrolls to the choose-your-glow icon strip below. */
  chooseGlowLinkLabel: 'Choose your glow',
  chooseGlowStripAnchor: 'lighting-choose-glow',
  quickStripLabel: 'Jump to a collection',
  chapterShelfEmptyTitle: 'This scene is still warming up',
  chapterShelfEmptyBody:
    'Picks for this collection are being wired in — head back to Lighting or try filters.',
  mosaicHeading: 'Scenes for the evening',
  mosaicSubtitle: 'Ten lighting scenes — hover to raise the dimmer, open one to shop its glow.',
  mosaicTilePattern: 'dimmer-cards' as const,
  imagery: 'lighting-premium-glow' as const,
  serviceStrip: false as const,
  /** Feel-good redesign flag — templates branch on this from Phase 1. */
  feelGoodHub: true as const,
  feelGoodHubVersion: LIGHTING_HOME_ALIGNMENT.hubVersion,
  replaceGenericStoryBand: true as const,
  /** Feel-good v2 skips mosaic + pill quick-jump (Phase 3). */
  skipHubMosaic: true as const,
  /** Lantern-arch portrait icon frame — not circular (beds/living) or squircle (kitchen). */
  chooseGlowIconShape: 'lantern-arch' as const,
} as const;

/** Hub signature rail — keep ES search (catalogue truth). */
export const LIGHTING_SIGNATURE_RAIL_LOCK = {
  strategy: 'theme-es-search' as const,
  query: 'lamp',
  label: 'Glow edit',
  title: 'Lamps that make evenings linger',
  blurb: 'Pendants, desk lamps, and soft-glow companions — the warm light your late hours deserve.',
  ctaLabel: 'See all lamps',
  phase5Merchandising: 'theme-es-search-q-lamp' as const,
} as const;

/** Live product rails on hub — home chrome eyebrow (Phase 4). */
export const LIGHTING_FIRST_LIGHT_RAILS = {
  eyebrow: 'First light picks',
  seeAllLabel: 'See all picks',
  secondaryEyebrow: 'More ways to glow',
} as const;

export type LightingAmbientEditorialSpotlight = {
  slug: string;
  eyebrow: string;
  tone: 'table' | 'sparkle';
};

/** Editorial spotlight pair — mid-list chapters (Phase 4). */
export const LIGHTING_AMBIENT_EDITORIAL_PAIR: readonly LightingAmbientEditorialSpotlight[] = [
  { slug: 'table-lamps', eyebrow: 'Close, kind light', tone: 'table' },
  { slug: 'decorative-lighting', eyebrow: 'String a little magic', tone: 'sparkle' },
] as const;

export type LightingPremiumCollectionLock = {
  slug: string;
  manifestName: string;
  heroTitle: string;
  feelingLine: string;
  mosaicTeaser: string;
  moodId: string;
};

/** Ten L2 collections — order matches manifest sortOrder. */
export const LIGHTING_PREMIUM_COLLECTIONS: LightingPremiumCollectionLock[] = [
  {
    slug: 'chandeliers',
    manifestName: 'Chandeliers',
    heroTitle: 'Chandeliers',
    feelingLine: 'Grand light for grand evenings.',
    mosaicTeaser: 'Statement chandeliers that crown the room.',
    moodId: 'lighting--chandeliers',
  },
  {
    slug: 'pendant-lights',
    manifestName: 'Pendant Lights',
    heroTitle: 'Pendant Lights',
    feelingLine: 'A warm pool over every table.',
    mosaicTeaser: 'Pendants that hang the light just right.',
    moodId: 'lighting--pendant-lights',
  },
  {
    slug: 'ceiling-lights',
    manifestName: 'Ceiling Lights',
    heroTitle: 'Ceiling Lights',
    feelingLine: 'Even light, easy evenings.',
    mosaicTeaser: 'Flush and semi-flush lights for every room.',
    moodId: 'lighting--ceiling-lights',
  },
  {
    slug: 'wall-lights',
    manifestName: 'Wall Lights',
    heroTitle: 'Wall Lights',
    feelingLine: 'Soft washes, quiet corners.',
    mosaicTeaser: 'Sconces and washers that paint the walls.',
    moodId: 'lighting--wall-lights',
  },
  {
    slug: 'table-lamps',
    manifestName: 'Table Lamps',
    heroTitle: 'Table Lamps',
    feelingLine: 'Your late-night reading companion.',
    mosaicTeaser: 'Bedside and desk lamps for close, kind light.',
    moodId: 'lighting--table-lamps',
  },
  {
    slug: 'floor-lamps',
    manifestName: 'Floor Lamps',
    heroTitle: 'Floor Lamps',
    feelingLine: 'A column of calm in the corner.',
    mosaicTeaser: 'Arc and column lamps that anchor a corner.',
    moodId: 'lighting--floor-lamps',
  },
  {
    slug: 'bulbs-and-tubes',
    manifestName: 'Bulbs & Tubes',
    heroTitle: 'Bulbs & Tubes',
    feelingLine: 'The right white for the right hour.',
    mosaicTeaser: 'LEDs and tubes in every warmth and watt.',
    moodId: 'lighting--bulbs-and-tubes',
  },
  {
    slug: 'strip-and-cabinet-lighting',
    manifestName: 'Strip & Cabinet Lighting',
    heroTitle: 'Strip & Cabinet Lighting',
    feelingLine: 'Glow tucked into every edge.',
    mosaicTeaser: 'Strips and pucks that line shelves and coves.',
    moodId: 'lighting--strip-and-cabinet-lighting',
  },
  {
    slug: 'outdoor-and-solar-lighting',
    manifestName: 'Outdoor & Solar Lighting',
    heroTitle: 'Outdoor & Solar Lighting',
    feelingLine: 'The garden keeps the evening going.',
    mosaicTeaser: 'Path, wall, and solar lights for outside hours.',
    moodId: 'lighting--outdoor-and-solar-lighting',
  },
  {
    slug: 'decorative-lighting',
    manifestName: 'Decorative Lighting',
    heroTitle: 'Decorative Lighting',
    feelingLine: 'String a little magic.',
    mosaicTeaser: 'Fairy strings and lanterns for soft sparkle.',
    moodId: 'lighting--decorative-lighting',
  },
];

const bySlug = new Map(LIGHTING_PREMIUM_COLLECTIONS.map((c) => [c.slug, c]));

export function lightingPremiumCollection(slug: string): LightingPremiumCollectionLock | undefined {
  return bySlug.get(slug);
}

export function lightingAmbientBeamTile(slug: string): LightingAmbientBeamTile | undefined {
  return LIGHTING_AMBIENT_BEAM_DUO.find((t) => t.slug === slug);
}

export function lightingFeelGoodHubEnabled(l1Code: string): boolean {
  return l1Code === LIGHTING_L1_CODE && LIGHTING_PREMIUM_DESIGN.feelGoodHub === true;
}
