import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';

/**
 * CX12 — Spiritual | Divine.
 * Feel: serene saffron/ivory, tranquil ritual.
 * Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock (#c2410c saffron).
 */
export const spiritualDivineL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'spiritual-divine',
  tagline: 'A quieter corner for every day',
  departmentFeeling: 'Saffron light, still air.',
  heroGradient: 'from-orange-100 via-white to-amber-50',
  cardGradient: 'from-orange-50/90 to-white',
  accent: '#c2410c',
  accentSoft: '#ffedd5',
  iconGlyph: '🕯',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle:
    'Pooja articles to meditation essentials — ten collections for the quiet ritual that steadies the home.',
  exploreCtaLabel: 'Begin the ritual',
  premiumHub: true,
  premiumHubLayout: 'sanctum',
  hubTrustLine: 'Ritual-ready picks · Live catalogue shelves',
  mosaicHeading: 'Morning offerings',
  mosaicSubtitle: 'Ten offerings under the arch — open one and set the corner right.',
  signatureMood: {
    label: 'The quiet ritual edit',
    title: 'Incense that softens the evening',
    blurb: 'Agarbatti sticks and fragrance for prayer corners — a simple start to a calmer room.',
    query: 'incense',
    ctaLabel: 'See all incense',
  },
};
