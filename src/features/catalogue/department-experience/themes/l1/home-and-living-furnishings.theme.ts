import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';

/**
 * CX6 — Home & Living - Furnishings.
 * Feel: soft textile pastels, layered comfort in calm teal.
 * Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock (#0f766e teal).
 */
export const homeAndLivingFurnishingsL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'home-and-living-furnishings',
  tagline: 'Everyday spa at home',
  departmentFeeling: 'Layer into something softer.',
  heroGradient: 'from-teal-50 via-white to-stone-50',
  cardGradient: 'from-teal-50/90 to-white',
  accent: '#0f766e',
  accentSoft: '#ccfbf1',
  iconGlyph: '🧺',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle:
    'Bedding, bath linen, cushions, and calm home layers — ten collections built for breathable comfort.',
  exploreCtaLabel: 'Start layering',
  premiumHub: true,
  premiumHubLayout: 'linen',
  hubTrustLine: 'Live catalogue layers · Soft-goods shelves',
  mosaicHeading: 'Build your layers',
  mosaicSubtitle: 'Ten airy collections — each opens a shelf of textures that soften the room.',
  signatureMood: {
    label: 'The everyday spa edit',
    title: 'Small comforts that feel like a retreat',
    blurb: 'Plush towels, bath trays, and calming touches — bring the unhurried spa feeling home.',
    query: 'bath',
    ctaLabel: 'See all bath comforts',
  },
};
