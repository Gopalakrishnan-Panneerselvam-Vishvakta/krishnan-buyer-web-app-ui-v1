import type { ReactNode } from 'react';
import type { DepartmentThemeTokens } from '../themes/tokens';
import type { CollectionTileInput } from '../SubsectionMosaic';

/** Props passed by DepartmentHero to each layout-specific hero body. */
export type HeroVariantProps = {
  theme: DepartmentThemeTokens;
  title: string;
  subtitle: string;
  eyebrow: string;
  ctaLabel: string;
  exploreHref: string;
  trustLine?: string;
  premium: boolean;
  /** Resolved hub hero art URL for this department. */
  hubHeroBg: string;
  /** Live hero art from the experience page (media heroes prefer this over hubHeroBg). */
  heroImageUrl?: string;
  /** L1 department code (for building collection spotlight links/art). */
  l1Code?: string;
  /** Ordered collection tiles — used by media heroes for spotlight side cards. */
  collections?: CollectionTileInput[];
  /** Optional wayfinding pills rendered at the hero's base (fills existing space). */
  quickJump?: ReactNode;
};
