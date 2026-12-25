import type { DepartmentL1ExperienceTheme } from '../l1ThemeTypes.ts';
import {
  FURNITURE_PREMIUM_DESIGN,
  FURNITURE_SIGNATURE_RAIL_LOCK,
} from '../../furniture/furniturePremiumLock.ts';

/**
 * CX3 — Furniture - Home & Office.
 * Feel: warm wood, honest comfort, rooms that work as hard as you do.
 * Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock (#b45309 amber).
 */
export const furnitureHomeAndOfficeL1ExperienceTheme: DepartmentL1ExperienceTheme = {
  l1Code: 'furniture-home-and-office',
  tagline: FURNITURE_PREMIUM_DESIGN.hubTagline,
  departmentFeeling: FURNITURE_PREMIUM_DESIGN.departmentFeeling,
  heroGradient: FURNITURE_PREMIUM_DESIGN.heroGradient,
  cardGradient: FURNITURE_PREMIUM_DESIGN.cardGradient,
  accent: FURNITURE_PREMIUM_DESIGN.accent,
  accentSoft: FURNITURE_PREMIUM_DESIGN.accentSoft,
  iconGlyph: '🛋',
  hubEyebrow: 'Shop By Categories',
  hubSubtitle: FURNITURE_PREMIUM_DESIGN.hubSubtitle,
  exploreCtaLabel: 'Explore furniture',
  premiumHub: true,
  premiumHubLayout: 'editorial',
  hubTrustLine: FURNITURE_PREMIUM_DESIGN.hubTrustLine,
  mosaicHeading: FURNITURE_PREMIUM_DESIGN.mosaicHeading,
  mosaicSubtitle: FURNITURE_PREMIUM_DESIGN.mosaicSubtitle,
  signatureMood: {
    label: FURNITURE_SIGNATURE_RAIL_LOCK.label,
    title: FURNITURE_SIGNATURE_RAIL_LOCK.title,
    blurb: FURNITURE_SIGNATURE_RAIL_LOCK.blurb,
    query: FURNITURE_SIGNATURE_RAIL_LOCK.query,
    ctaLabel: FURNITURE_SIGNATURE_RAIL_LOCK.ctaLabel,
    collectionSlug: 'sofas',
  },
};
