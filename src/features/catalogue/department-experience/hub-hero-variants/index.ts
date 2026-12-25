import type { ComponentType } from 'react';
import type { PremiumHubLayout } from '../themes/l1ThemeTypes';
import type { HeroVariantProps } from './types';
import { EditorialHero } from './EditorialHero';
import { PlayfulHero } from './PlayfulHero';
import { SereneHero } from './SereneHero';
import { LinenHero } from './LinenHero';
import { MarketHero } from './MarketHero';
import { GlowHero } from './GlowHero';
import { GalleryHero } from './GalleryHero';
import { StadiumHero } from './StadiumHero';
import { ShowroomHero } from './ShowroomHero';
import { SanctumHero } from './SanctumHero';
import { PulseHero } from './PulseHero';

export type { HeroVariantProps } from './types';

/**
 * Hero body per premium hub layout. Layouts without an entry fall back to
 * EditorialHero (also used by every non-premium hub).
 */
export const HUB_HERO_VARIANTS: Partial<Record<PremiumHubLayout, ComponentType<HeroVariantProps>>> = {
  editorial: EditorialHero,
  playful: PlayfulHero,
  serene: SereneHero,
  linen: LinenHero,
  market: MarketHero,
  glow: GlowHero,
  gallery: GalleryHero,
  stadium: StadiumHero,
  showroom: ShowroomHero,
  sanctum: SanctumHero,
  pulse: PulseHero,
};

export { EditorialHero };
