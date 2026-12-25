import type { DepartmentThemeTokens } from './tokens';

export type DepartmentSignatureMood = {
  label: string;
  title: string;
  blurb: string;
  query: string;
  ctaLabel: string;
  /**
   * Optional L2 collection slug to source full-detail PLP cards for the
   * signature rail (price, rating, deal, MRP, delivery). Falls back to the
   * department-level PLP when omitted.
   */
  collectionSlug?: string;
};

/**
 * Premium hub structures — one per premium department so no two hubs read alike:
 * editorial (furniture split hero) · playful (kids storybook) · serene (beds dusk)
 * linen (living spa bands) · market (kitchen menu) · glow (lighting golden hour)
 * gallery (decor framed wall) · stadium (sports diagonal) · showroom (appliances spec)
 * sanctum (spiritual arch) · pulse (electronics circuit).
 */
export type PremiumHubLayout =
  | 'editorial'
  | 'playful'
  | 'serene'
  | 'linen'
  | 'market'
  | 'glow'
  | 'gallery'
  | 'stadium'
  | 'showroom'
  | 'sanctum'
  | 'pulse';

export type DepartmentL1ExperienceTheme = DepartmentThemeTokens & {
  signatureMood: DepartmentSignatureMood;
  hubEyebrow?: string;
  hubSubtitle?: string;
  exploreCtaLabel?: string;
  /** Phase 1+ premium L1 hub (furniture flagship). */
  premiumHub?: boolean;
  premiumHubLayout?: PremiumHubLayout;
  hubTrustLine?: string;
  mosaicHeading?: string;
  mosaicSubtitle?: string;
};
