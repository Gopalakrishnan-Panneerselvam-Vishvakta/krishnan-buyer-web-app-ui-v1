import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';

/**
 * CX10 — Sports & Fitness.
 * Feel: energetic teal/lime, motion and personal bests.
 * Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock (#0d9488 teal/lime).
 */
export const sportsAndFitnessL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'sports-and-fitness',
  tagline: 'Built for your next personal best',
  departmentFeeling: 'Move more, sit pretty later.',
  heroGradient: 'from-teal-100 via-white to-lime-50',
  cardGradient: 'from-teal-50/90 to-white',
  accent: '#0d9488',
  accentSoft: '#ccfbf1',
  iconGlyph: '🏸',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle:
    'Yoga mats to racket sets — ten collections that say game on and get the whole house off the sofa.',
  exploreCtaLabel: 'Take your lane',
  premiumHub: true,
  premiumHubLayout: 'stadium',
  hubTrustLine: 'Match-ready picks · Live catalogue shelves',
  mosaicHeading: 'Pick your lane',
  mosaicSubtitle: 'Ten lanes of sport and sweat — line up in one and go.',
  signatureMood: {
    label: 'The game night edit',
    title: 'Racket sets that start backyard rivalries',
    blurb: 'Grab-and-go badminton sets and court-ready gear — the fastest way to turn an evening into a match.',
    query: 'badminton',
    ctaLabel: 'See all racket sets',
  },
};
