import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';

/**
 * CX8 — Lighting.
 * Feel: twilight glow on home canvas — switch on the mood.
 * Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock (#d97706 amber secondary).
 */
export const lightingL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'lighting',
  tagline: 'Set the mood, one glow at a time',
  departmentFeeling: 'Switch on the mood.',
  heroGradient: 'from-amber-50 via-white to-violet-50',
  cardGradient: 'from-amber-50/90 to-white',
  accent: '#d97706',
  accentSoft: '#fef3c7',
  iconGlyph: '💡',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle:
    'Chandeliers to fairy lights — ten collections that turn switches into moods and rooms into glow.',
  exploreCtaLabel: 'Set the scene',
  premiumHub: true,
  premiumHubLayout: 'glow',
  hubTrustLine: 'Warm-light picks · Live catalogue shelves',
  mosaicHeading: 'Scenes for the evening',
  mosaicSubtitle: 'Ten lighting scenes — hover to raise the dimmer, open one to shop its glow.',
  signatureMood: {
    label: 'Glow edit',
    title: 'Lamps that make evenings linger',
    blurb: 'Pendants, desk lamps, and soft-glow companions — the warm light your late hours deserve.',
    query: 'lamp',
    ctaLabel: 'See all lamps',
  },
};
