import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';

/**
 * CX9 — Home Décor.
 * Feel: gallery terracotta and blush, curated corners.
 * Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock (#be123c terracotta).
 */
export const homeDecorL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'home-decor',
  tagline: 'Every corner deserves a story',
  departmentFeeling: 'Style the corners that tell your story.',
  heroGradient: 'from-rose-100 via-white to-orange-50',
  cardGradient: 'from-rose-50/90 to-white',
  accent: '#be123c',
  accentSoft: '#ffe4e6',
  iconGlyph: '🖼',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle:
    'Wall art to festive accents — ten curated corners of finishing touches that make a house unmistakably yours.',
  exploreCtaLabel: 'Curate your corners',
  premiumHub: true,
  premiumHubLayout: 'gallery',
  hubTrustLine: 'Gallery-styled picks · Live catalogue shelves',
  mosaicHeading: 'The exhibits',
  mosaicSubtitle: 'Ten framed collections — step up to any exhibit and take the styling home.',
  signatureMood: {
    label: 'The curated corner edit',
    title: 'Pieces that pull a room together',
    blurb: 'Planters, mirrors, candles, and quiet accents — small choices that do the big styling work.',
    query: 'decor',
    ctaLabel: 'See all décor picks',
  },
};
