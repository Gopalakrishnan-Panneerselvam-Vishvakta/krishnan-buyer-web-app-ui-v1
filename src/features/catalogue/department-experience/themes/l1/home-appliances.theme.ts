import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';

/**
 * CX11 — Home Appliances.
 * Feel: clean steel blue/white, smart utility.
 * Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock (#1d4ed8 steel blue).
 */
export const homeAppliancesL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'home-appliances',
  tagline: 'Quiet power for every room',
  departmentFeeling: 'Steel, white, and ready.',
  heroGradient: 'from-blue-100 via-white to-slate-100',
  cardGradient: 'from-blue-50/90 to-white',
  accent: '#1d4ed8',
  accentSoft: '#dbeafe',
  iconGlyph: '⚡',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle:
    'Large appliances to personal care — ten collections of quiet workhorses that keep the house humming.',
  exploreCtaLabel: 'Walk the floor',
  premiumHub: true,
  premiumHubLayout: 'showroom',
  hubTrustLine: 'Spec-checked picks · Live catalogue shelves',
  mosaicHeading: 'The floor units',
  mosaicSubtitle: 'Ten units on the showroom floor — open a spec card and take one home.',
  signatureMood: {
    label: 'The smart utility edit',
    title: 'Guardians for the machines that run your day',
    blurb: 'Voltage stabilizers and cooling-side essentials — the quiet gear that protects what you already own.',
    query: 'stabilizer',
    ctaLabel: 'See all stabilizers',
  },
};
