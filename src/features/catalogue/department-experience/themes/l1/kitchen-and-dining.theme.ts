import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';

/**
 * CX7 — Kitchen & Dining.
 * Feel: fresh green and citrus, gather & feast.
 * Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock (#15803d herb green).
 */
export const kitchenAndDiningL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'kitchen-and-dining',
  tagline: 'Where every good day is plated',
  departmentFeeling: 'Fresh herbs, full tables.',
  heroGradient: 'from-green-100 via-white to-lime-50',
  cardGradient: 'from-green-50/90 to-white',
  accent: '#15803d',
  accentSoft: '#dcfce7',
  iconGlyph: '🍽',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle:
    'Cookware, dinnerware, and serveware — ten collections built for kitchens that cook loud and tables that stay late.',
  exploreCtaLabel: 'Start cooking',
  premiumHub: true,
  premiumHubLayout: 'market',
  hubTrustLine: 'Market-fresh picks · Live catalogue shelves',
  mosaicHeading: "Today's menu",
  mosaicSubtitle: 'Ten courses of kitchen and dining — each opens a shelf ready to gather and feast.',
  signatureMood: {
    label: 'The gather & feast edit',
    title: 'Kitchen favourites guests always ask about',
    blurb: 'Dinner sets, sturdy cookware, and serve-worthy pieces — everything for meals that turn into memories.',
    query: 'kitchen',
    ctaLabel: 'See all kitchen picks',
  },
};
