import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';

/**
 * CX5 — Beds & Mattresses.
 * Feel: calm daybreak rest — home shell with very light sky-blue wash.
 * Palette lock: soft sky accent (#38bdf8 on #f0f9ff).
 */
export const bedsAndMattressesL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'beds-and-mattresses',
  tagline: 'Your best sleep starts here',
  departmentFeeling: 'Unwind into something softer.',
  heroGradient: 'from-sky-50 via-white to-slate-50',
  cardGradient: 'from-sky-50/90 to-white',
  accent: '#38bdf8',
  accentSoft: '#f0f9ff',
  iconGlyph: '🌙',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle:
    'Beds, mattresses, and everything between you and eight good hours — ten collections built for deep rest.',
  exploreCtaLabel: 'Start winding down',
  premiumHub: true,
  premiumHubLayout: 'serene',
  hubTrustLine: 'Rest-tested picks · Live catalogue shelves',
  mosaicHeading: 'Shop collections',
  signatureMood: {
    label: "Tonight's rest edit",
    title: 'Pieces that make bedtime the best time',
    blurb: 'Supportive mattresses, solid frames, and calm bedside companions — start where the day ends.',
    query: 'sleep',
    ctaLabel: 'See all sleep picks',
  },
};
