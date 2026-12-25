import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';

/**
 * Electronics L1 hub.
 * Feel: electric sky on cool slate — screens, sound, and pocket tech.
 * Accent #0284c7 distinct from Home Appliances steel blue (#1d4ed8).
 */
export const electronicsL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'electronics',
  tagline: 'Screens, sound, and pocket tech',
  departmentFeeling: 'Plug in. Power up.',
  heroGradient: 'from-sky-100 via-white to-slate-50',
  cardGradient: 'from-sky-50/90 to-white',
  accent: '#0284c7',
  accentSoft: '#e0f2fe',
  iconGlyph: '📱',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle:
    'Televisions to wearables — ten signal-sharp collections of electronics for entertainment, work, and everyday carry.',
  exploreCtaLabel: 'Power up',
  premiumHub: true,
  premiumHubLayout: 'pulse',
  hubTrustLine: 'Signal-sharp picks · Live catalogue shelves',
  mosaicHeading: 'System modules',
  mosaicSubtitle: 'Ten modules on the board — open one and power up your setup.',
  signatureMood: {
    label: 'The living-room screen edit',
    title: 'Televisions ready for movie night',
    blurb: 'Sample-catalogue televisions — the clearest entry point into the Electronics department.',
    query: 'television',
    ctaLabel: 'See all televisions',
  },
};
