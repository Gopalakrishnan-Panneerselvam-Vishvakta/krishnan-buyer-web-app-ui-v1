import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';
import {
  KIDS_PREMIUM_DESIGN,
  KIDS_SIGNATURE_RAIL_LOCK,
} from '../../kids/kidsPremiumLock.ts';

/**
 * CX4 — Kids Exclusive (premium flagship).
 * Feel: playful coral/sky, rounded storybook surfaces — distinct from furniture amber editorial.
 * Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock (#e8590c coral).
 */
export const kidsExclusiveL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'kids-exclusive',
  tagline: KIDS_PREMIUM_DESIGN.hubTagline,
  departmentFeeling: KIDS_PREMIUM_DESIGN.departmentFeeling,
  heroGradient: KIDS_PREMIUM_DESIGN.heroGradient,
  cardGradient: KIDS_PREMIUM_DESIGN.cardGradient,
  accent: KIDS_PREMIUM_DESIGN.accent,
  accentSoft: KIDS_PREMIUM_DESIGN.accentSoft,
  iconGlyph: '🎈',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle: KIDS_PREMIUM_DESIGN.hubSubtitle,
  exploreCtaLabel: 'Begin the story',
  premiumHub: true,
  premiumHubLayout: 'playful',
  hubTrustLine: KIDS_PREMIUM_DESIGN.hubTrustLine,
  mosaicHeading: KIDS_PREMIUM_DESIGN.mosaicHeading,
  mosaicSubtitle: KIDS_PREMIUM_DESIGN.mosaicSubtitle,
  signatureMood: {
    label: KIDS_SIGNATURE_RAIL_LOCK.label,
    title: KIDS_SIGNATURE_RAIL_LOCK.title,
    blurb: KIDS_SIGNATURE_RAIL_LOCK.blurb,
    query: KIDS_SIGNATURE_RAIL_LOCK.query,
    ctaLabel: KIDS_SIGNATURE_RAIL_LOCK.ctaLabel,
  },
};
