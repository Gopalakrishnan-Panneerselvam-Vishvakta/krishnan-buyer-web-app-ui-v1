import type { PremiumHubLayout } from './themes/l1ThemeTypes';

/**
 * Central config for premium hub layouts. Each premium department renders the
 * same structural components (hero shell, mosaic, signature rail) but with a
 * completely distinct geometry + label language driven by this map.
 *
 * IMPORTANT: editorial/playful/serene entries must keep the exact class
 * strings the furniture/kids/beds smokes assert on.
 */

export type HeroLayoutConfig = {
  /** Extra classes appended to the hero <section> (after --premium). */
  sectionModifier: string;
  /** Editorial keeps the legacy background-image + overlay on the section. */
  applyBgImage: boolean;
};

export type MosaicLayoutConfig = {
  sectionModifier: string;
  leadModifier: string;
  gridClass: string;
  liClass: string;
  postcardModifier: string;
  /** null → editorial numbered index + kind badge. */
  labelPrefix: string | null;
  labelClass: string;
  arrowModifier: string;
  featuredFirstTile: boolean;
};

export type RailMastheadConfig =
  | { kind: 'default' }
  | {
      kind: 'pill';
      glyph: string;
      glyphClass: string;
      pillText: string;
      pillClass: string;
      /** true → inline style backgroundColor: theme.accent (kids pattern); false → CSS-driven (beds pattern). */
      pillAccentBg: boolean;
    };

export type RailCardBadgeConfig =
  | { kind: 'index' }
  | { kind: 'glyph'; glyph: string; className: string };

export type RailLayoutConfig = {
  sectionModifier: string;
  /** Dark shelves suppress the light accent gradient on the inner wrapper. */
  suppressInnerGradient: boolean;
  masthead: RailMastheadConfig;
  moodLabelModifier: string;
  /** false → mood label color comes from CSS, not inline accent (dark shelves). */
  moodLabelAccentColor: boolean;
  headerModifier: string;
  ctaClass: string;
  listClass: string;
  liModifier: string;
  cardModifier: string;
  cardBadge: RailCardBadgeConfig;
};

export type HubLayoutConfig = {
  hero: HeroLayoutConfig;
  mosaic: MosaicLayoutConfig;
  rail: RailLayoutConfig;
};

const DEFAULT_MOSAIC_GRID = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3';
const DEFAULT_RAIL_CTA = 'department-signature-rail__cta text-sm font-semibold text-[var(--brand-link)] hover:underline';
const DEFAULT_RAIL_LIST = 'department-signature-rail__grid mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5';
const DARK_RAIL_CTA =
  'department-signature-rail__cta department-signature-rail__cta--dark inline-flex min-h-10 items-center rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white/90 transition hover:bg-white/20';

function glyphBadgeClass(layout: string): string {
  return `department-signature-rail__card-glyph department-signature-rail__card-glyph--${layout} absolute left-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full text-xs shadow-sm`;
}

export const HUB_LAYOUT_CONFIG: Record<PremiumHubLayout, HubLayoutConfig> = {
  /* ------------------------------------------------------------------ */
  /* Existing layouts — markup must stay byte-compatible.                */
  /* ------------------------------------------------------------------ */
  editorial: {
    hero: { sectionModifier: '', applyBgImage: true },
    mosaic: {
      sectionModifier: '',
      leadModifier: '',
      gridClass: DEFAULT_MOSAIC_GRID,
      liClass: '',
      postcardModifier: '',
      labelPrefix: null,
      labelClass: '',
      arrowModifier: '',
      featuredFirstTile: true,
    },
    rail: {
      sectionModifier: '',
      suppressInnerGradient: false,
      masthead: { kind: 'default' },
      moodLabelModifier: '',
      moodLabelAccentColor: true,
      headerModifier: '',
      ctaClass: DEFAULT_RAIL_CTA,
      listClass: DEFAULT_RAIL_LIST,
      liModifier: '',
      cardModifier: '',
      cardBadge: { kind: 'index' },
    },
  },
  playful: {
    hero: {
      sectionModifier: ' department-hub-hero--playful department-hub-hero--storybook',
      applyBgImage: false,
    },
    mosaic: {
      sectionModifier: ' department-collection-mosaic--playful department-collection-mosaic--storybook',
      leadModifier: ' department-themes-lead--storybook',
      gridClass:
        'department-collection-mosaic__story-grid grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6',
      liClass: 'min-w-0',
      postcardModifier: ' department-postcard--playful department-postcard--storybook',
      labelPrefix: 'Chapter',
      labelClass: 'department-postcard__chapter-label',
      arrowModifier: ' department-postcard__arrow--playful',
      featuredFirstTile: false,
    },
    rail: {
      sectionModifier: ' department-signature-rail--playful',
      suppressInnerGradient: false,
      masthead: {
        kind: 'pill',
        glyph: '📖',
        glyphClass: 'department-signature-rail__play-badge text-lg',
        pillText: 'Story favourites',
        pillClass:
          'department-signature-rail__play-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-sm',
        pillAccentBg: true,
      },
      moodLabelModifier: '',
      moodLabelAccentColor: true,
      headerModifier: ' department-signature-rail__header--playful',
      ctaClass:
        'department-signature-rail__cta department-signature-rail__cta--playful inline-flex min-h-10 items-center rounded-full border-2 border-slate-200 bg-white px-4 text-sm font-bold text-slate-800 transition hover:border-[var(--department-accent)] hover:text-[var(--department-accent)]',
      listClass:
        'department-signature-rail__scroll mt-5 flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:grid-cols-5',
      liModifier: ' w-[72vw] max-w-[220px] shrink-0 snap-start sm:w-auto sm:max-w-none',
      cardModifier: ' department-signature-rail__card--playful',
      cardBadge: {
        kind: 'glyph',
        glyph: '★',
        className:
          'department-signature-rail__card-spark absolute left-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-sm shadow-sm',
      },
    },
  },
  serene: {
    hero: { sectionModifier: ' department-hub-hero--serene', applyBgImage: false },
    mosaic: {
      sectionModifier: ' department-collection-mosaic--serene',
      leadModifier: ' department-themes-lead--serene',
      gridClass:
        'department-collection-mosaic__ritual-grid department-collection-mosaic__ritual-grid--bento grid gap-3 md:grid-cols-3',
      liClass: '',
      postcardModifier: ' department-postcard--serene',
      labelPrefix: 'Ritual',
      labelClass: 'department-postcard__ritual-label',
      arrowModifier: '',
      featuredFirstTile: false,
    },
    rail: {
      sectionModifier: ' department-signature-rail--serene',
      suppressInnerGradient: true,
      masthead: {
        kind: 'pill',
        glyph: '🌙',
        glyphClass: 'department-signature-rail__moon-badge text-lg',
        pillText: 'Rest edit',
        pillClass:
          'department-signature-rail__rest-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm',
        pillAccentBg: true,
      },
      moodLabelModifier: ' department-signature-rail__mood-label--serene',
      moodLabelAccentColor: true,
      headerModifier: '',
      ctaClass: DEFAULT_RAIL_CTA,
      listClass: DEFAULT_RAIL_LIST,
      liModifier: '',
      cardModifier: ' department-signature-rail__card--serene',
      cardBadge: {
        kind: 'glyph',
        glyph: '✦',
        className:
          'department-signature-rail__card-star department-signature-rail__card-glyph--serene absolute left-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full text-xs shadow-sm',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* Eight-department rollout layouts.                                   */
  /* ------------------------------------------------------------------ */

  /** Living & Furnishings — airy daylight spa, full-width alternating layer bands. */
  linen: {
    hero: { sectionModifier: ' department-hub-hero--linen', applyBgImage: false },
    mosaic: {
      sectionModifier: ' department-collection-mosaic--linen',
      leadModifier: ' department-themes-lead--linen',
      gridClass: 'department-collection-mosaic__linen-bands grid grid-cols-1 gap-5',
      liClass: '',
      postcardModifier: ' department-postcard--linen',
      labelPrefix: 'Layer',
      labelClass: 'department-postcard__linen-label',
      arrowModifier: '',
      featuredFirstTile: false,
    },
    rail: {
      sectionModifier: ' department-signature-rail--linen',
      suppressInnerGradient: true,
      masthead: {
        kind: 'pill',
        glyph: '🌿',
        glyphClass: 'department-signature-rail__linen-badge text-lg',
        pillText: 'Spa edit',
        pillClass:
          'department-signature-rail__linen-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm',
        pillAccentBg: true,
      },
      moodLabelModifier: '',
      moodLabelAccentColor: true,
      headerModifier: '',
      ctaClass: DEFAULT_RAIL_CTA,
      listClass: DEFAULT_RAIL_LIST,
      liModifier: '',
      cardModifier: ' department-signature-rail__card--linen',
      cardBadge: { kind: 'glyph', glyph: '❋', className: glyphBadgeClass('linen') },
    },
  },

  /** Kitchen & Dining — fresh market menu, 4-col compact menu cards. */
  market: {
    hero: { sectionModifier: ' department-hub-hero--market', applyBgImage: false },
    mosaic: {
      sectionModifier: ' department-collection-mosaic--market',
      leadModifier: ' department-themes-lead--market',
      gridClass: 'department-collection-mosaic__menu-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4',
      liClass: 'min-w-0',
      postcardModifier: ' department-postcard--market',
      labelPrefix: 'Course',
      labelClass: 'department-postcard__course-label',
      arrowModifier: '',
      featuredFirstTile: false,
    },
    rail: {
      sectionModifier: ' department-signature-rail--market',
      suppressInnerGradient: true,
      masthead: {
        kind: 'pill',
        glyph: '🍋',
        glyphClass: 'department-signature-rail__market-badge text-lg',
        pillText: 'Feast edit',
        pillClass:
          'department-signature-rail__market-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm',
        pillAccentBg: true,
      },
      moodLabelModifier: '',
      moodLabelAccentColor: true,
      headerModifier: '',
      ctaClass: DEFAULT_RAIL_CTA,
      listClass: DEFAULT_RAIL_LIST,
      liModifier: '',
      cardModifier: ' department-signature-rail__card--market',
      cardBadge: { kind: 'glyph', glyph: '✺', className: glyphBadgeClass('market') },
    },
  },

  /** Lighting — fluorescent daylight, 3-col glowing tube cards. */
  glow: {
    hero: { sectionModifier: ' department-hub-hero--glow', applyBgImage: false },
    mosaic: {
      sectionModifier: ' department-collection-mosaic--glow',
      leadModifier: ' department-themes-lead--glow',
      gridClass: 'department-collection-mosaic__glow-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3',
      liClass: '',
      postcardModifier: ' department-postcard--glow',
      labelPrefix: 'Scene',
      labelClass: 'department-postcard__scene-label',
      arrowModifier: '',
      featuredFirstTile: false,
    },
    rail: {
      sectionModifier: ' department-signature-rail--glow',
      suppressInnerGradient: true,
      masthead: {
        kind: 'pill',
        glyph: '🕯️',
        glyphClass: 'department-signature-rail__glow-badge text-lg',
        pillText: 'Golden hour',
        pillClass:
          'department-signature-rail__glow-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm',
        pillAccentBg: false,
      },
      moodLabelModifier: ' department-signature-rail__mood-label--glow',
      moodLabelAccentColor: false,
      headerModifier: '',
      ctaClass:
        'department-signature-rail__cta department-signature-rail__cta--glow inline-flex min-h-10 items-center rounded-full border border-sky-300/70 bg-white/80 px-5 text-sm font-semibold text-sky-900 transition hover:bg-white',
      listClass: DEFAULT_RAIL_LIST,
      liModifier: '',
      cardModifier: ' department-signature-rail__card--glow',
      cardBadge: { kind: 'glyph', glyph: '◐', className: glyphBadgeClass('glow') },
    },
  },

  /** Home Decor — curated gallery wall, framed tiles with plaque labels. */
  gallery: {
    hero: { sectionModifier: ' department-hub-hero--gallery', applyBgImage: false },
    mosaic: {
      sectionModifier: ' department-collection-mosaic--gallery',
      leadModifier: ' department-themes-lead--gallery',
      gridClass: 'department-collection-mosaic__gallery-wall grid gap-5 sm:grid-cols-2 lg:grid-cols-3',
      liClass: '',
      postcardModifier: ' department-postcard--gallery',
      labelPrefix: 'Exhibit',
      labelClass: 'department-postcard__exhibit-label',
      arrowModifier: '',
      featuredFirstTile: false,
    },
    rail: {
      sectionModifier: ' department-signature-rail--gallery',
      suppressInnerGradient: true,
      masthead: {
        kind: 'pill',
        glyph: '🖼️',
        glyphClass: 'department-signature-rail__gallery-badge text-lg',
        pillText: 'Curated edit',
        pillClass:
          'department-signature-rail__gallery-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm',
        pillAccentBg: true,
      },
      moodLabelModifier: '',
      moodLabelAccentColor: true,
      headerModifier: '',
      ctaClass: DEFAULT_RAIL_CTA,
      listClass: DEFAULT_RAIL_LIST,
      liModifier: '',
      cardModifier: ' department-signature-rail__card--gallery',
      cardBadge: { kind: 'glyph', glyph: '❖', className: glyphBadgeClass('gallery') },
    },
  },

  /** Sports & Fitness — stadium energy, horizontal track-lane cards. */
  stadium: {
    hero: { sectionModifier: ' department-hub-hero--stadium', applyBgImage: false },
    mosaic: {
      sectionModifier: ' department-collection-mosaic--stadium',
      leadModifier: ' department-themes-lead--stadium',
      gridClass: 'department-collection-mosaic__lane-stack grid grid-cols-1 gap-3',
      liClass: '',
      postcardModifier: ' department-postcard--stadium',
      labelPrefix: 'Lane',
      labelClass: 'department-postcard__lane-label',
      arrowModifier: '',
      featuredFirstTile: false,
    },
    rail: {
      sectionModifier: ' department-signature-rail--stadium',
      suppressInnerGradient: true,
      masthead: {
        kind: 'pill',
        glyph: '🏅',
        glyphClass: 'department-signature-rail__stadium-badge text-lg',
        pillText: 'Game night',
        pillClass:
          'department-signature-rail__stadium-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-lime-100 shadow-sm',
        pillAccentBg: false,
      },
      moodLabelModifier: ' department-signature-rail__mood-label--stadium',
      moodLabelAccentColor: false,
      headerModifier: '',
      ctaClass: DARK_RAIL_CTA,
      listClass: DEFAULT_RAIL_LIST,
      liModifier: '',
      cardModifier: ' department-signature-rail__card--stadium',
      cardBadge: { kind: 'glyph', glyph: '▸', className: glyphBadgeClass('stadium') },
    },
  },

  /** Home Appliances — clean tech showroom, 5-col compact spec cards. */
  showroom: {
    hero: { sectionModifier: ' department-hub-hero--showroom', applyBgImage: false },
    mosaic: {
      sectionModifier: ' department-collection-mosaic--showroom',
      leadModifier: ' department-themes-lead--showroom',
      gridClass:
        'department-collection-mosaic__spec-grid grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
      liClass: 'min-w-0',
      postcardModifier: ' department-postcard--showroom',
      labelPrefix: 'Unit',
      labelClass: 'department-postcard__unit-label',
      arrowModifier: '',
      featuredFirstTile: false,
    },
    rail: {
      sectionModifier: ' department-signature-rail--showroom',
      suppressInnerGradient: true,
      masthead: {
        kind: 'pill',
        glyph: '⚙️',
        glyphClass: 'department-signature-rail__showroom-badge text-lg',
        pillText: 'Smart utility',
        pillClass:
          'department-signature-rail__showroom-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm',
        pillAccentBg: true,
      },
      moodLabelModifier: '',
      moodLabelAccentColor: true,
      headerModifier: '',
      ctaClass: DEFAULT_RAIL_CTA,
      listClass: DEFAULT_RAIL_LIST,
      liModifier: '',
      cardModifier: ' department-signature-rail__card--showroom',
      cardBadge: { kind: 'glyph', glyph: '▣', className: glyphBadgeClass('showroom') },
    },
  },

  /** Spiritual | Divine — temple dawn, 4-col arch-top offering tiles. */
  sanctum: {
    hero: { sectionModifier: ' department-hub-hero--sanctum', applyBgImage: false },
    mosaic: {
      sectionModifier: ' department-collection-mosaic--sanctum',
      leadModifier: ' department-themes-lead--sanctum',
      gridClass: 'department-collection-mosaic__arch-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4',
      liClass: 'min-w-0',
      postcardModifier: ' department-postcard--sanctum',
      labelPrefix: 'Offering',
      labelClass: 'department-postcard__offering-label',
      arrowModifier: '',
      featuredFirstTile: false,
    },
    rail: {
      sectionModifier: ' department-signature-rail--sanctum',
      suppressInnerGradient: true,
      masthead: {
        kind: 'pill',
        glyph: '🪔',
        glyphClass: 'department-signature-rail__sanctum-badge text-lg',
        pillText: 'Quiet ritual',
        pillClass:
          'department-signature-rail__sanctum-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm',
        pillAccentBg: true,
      },
      moodLabelModifier: '',
      moodLabelAccentColor: true,
      headerModifier: '',
      ctaClass: DEFAULT_RAIL_CTA,
      listClass: DEFAULT_RAIL_LIST,
      liModifier: '',
      cardModifier: ' department-signature-rail__card--sanctum',
      cardBadge: { kind: 'glyph', glyph: '✾', className: glyphBadgeClass('sanctum') },
    },
  },

  /** Electronics — midnight circuit, 4-col dark module cards. */
  pulse: {
    hero: { sectionModifier: ' department-hub-hero--pulse', applyBgImage: false },
    mosaic: {
      sectionModifier: ' department-collection-mosaic--pulse',
      leadModifier: ' department-themes-lead--pulse',
      gridClass: 'department-collection-mosaic__module-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4',
      liClass: 'min-w-0',
      postcardModifier: ' department-postcard--pulse',
      labelPrefix: 'Module',
      labelClass: 'department-postcard__module-label',
      arrowModifier: '',
      featuredFirstTile: false,
    },
    rail: {
      sectionModifier: ' department-signature-rail--pulse',
      suppressInnerGradient: true,
      masthead: {
        kind: 'pill',
        glyph: '⚡',
        glyphClass: 'department-signature-rail__pulse-badge text-lg',
        pillText: 'Screen edit',
        pillClass:
          'department-signature-rail__pulse-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cyan-50 shadow-sm',
        pillAccentBg: false,
      },
      moodLabelModifier: ' department-signature-rail__mood-label--pulse',
      moodLabelAccentColor: false,
      headerModifier: '',
      ctaClass: DARK_RAIL_CTA,
      listClass: DEFAULT_RAIL_LIST,
      liModifier: '',
      cardModifier: ' department-signature-rail__card--pulse',
      cardBadge: { kind: 'glyph', glyph: '▰', className: glyphBadgeClass('pulse') },
    },
  },
};

export function hubLayoutConfig(layout: PremiumHubLayout | undefined): HubLayoutConfig {
  return HUB_LAYOUT_CONFIG[layout ?? 'editorial'] ?? HUB_LAYOUT_CONFIG.editorial;
}
