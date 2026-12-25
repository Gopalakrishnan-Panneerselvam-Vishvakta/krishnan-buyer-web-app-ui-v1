import type { ReactNode } from 'react';
import { appliancesFeelGoodHubEnabled } from './appliances/appliancesPremiumLock';
import { spiritualFeelGoodHubEnabled } from './spiritual/spiritualPremiumLock';
import { electronicsFeelGoodHubEnabled } from './electronics/electronicsPremiumLock';
import { furnitureFeelGoodHubEnabled } from './furniture/furniturePremiumLock';
import { kidsFeelGoodHubEnabled } from './kids/kidsPremiumLock';
import { bedsFeelGoodHubEnabled } from './beds/bedsPremiumLock';
import { decorFeelGoodHubEnabled } from './decor/decorPremiumLock';
import { sportsFeelGoodHubEnabled } from './sports/sportsPremiumLock';
import { kitchenFeelGoodHubEnabled } from './kitchen/kitchenPremiumLock';
import { lightingFeelGoodHubEnabled } from './lighting/lightingPremiumLock';
import { livingFeelGoodHubEnabled } from './living/livingPremiumLock';
import { departmentHubHeroBgUrl, layeredDepartmentBackground } from './departmentAssets';
import { hubLayoutConfig } from './hubLayoutConfig';
import { HUB_HERO_VARIANTS, EditorialHero } from './hub-hero-variants';
import type { CollectionTileInput } from './SubsectionMosaic';
import type { DepartmentThemeTokens } from './themes/tokens';
import type { PremiumHubLayout } from './themes/l1ThemeTypes';

type DepartmentHeroProps = {
  theme: DepartmentThemeTokens;
  title: string;
  subtitle: string;
  exploreHref: string;
  eyebrow?: string;
  ctaLabel?: string;
  premium?: boolean;
  trustLine?: string;
  premiumLayout?: PremiumHubLayout;
  heroImageUrl?: string;
  collections?: CollectionTileInput[];
  quickJump?: ReactNode;
};

export function DepartmentHero({
  theme,
  title,
  subtitle,
  exploreHref,
  eyebrow = 'Shop By Categories',
  ctaLabel = 'Explore this department',
  premium = false,
  trustLine,
  premiumLayout = 'editorial',
  heroImageUrl,
  collections,
  quickJump,
}: DepartmentHeroProps) {
  const hubHeroBg = departmentHubHeroBgUrl(theme.l1Code);
  const layout: PremiumHubLayout = premium ? premiumLayout : 'editorial';
  const config = hubLayoutConfig(layout).hero;
  const Variant = (premium ? HUB_HERO_VARIANTS[layout] : EditorialHero) ?? EditorialHero;
  const feelGoodBeds = premium && bedsFeelGoodHubEnabled(theme.l1Code);
  const feelGoodLiving = premium && livingFeelGoodHubEnabled(theme.l1Code);
  const feelGoodKitchen = premium && kitchenFeelGoodHubEnabled(theme.l1Code);
  const feelGoodLighting = premium && lightingFeelGoodHubEnabled(theme.l1Code);
  const feelGoodDecor = premium && decorFeelGoodHubEnabled(theme.l1Code);
  const feelGoodSports = premium && sportsFeelGoodHubEnabled(theme.l1Code);
  const feelGoodAppliances = premium && appliancesFeelGoodHubEnabled(theme.l1Code);
  const feelGoodSpiritual = premium && spiritualFeelGoodHubEnabled(theme.l1Code);
  const feelGoodElectronics = premium && electronicsFeelGoodHubEnabled(theme.l1Code);
  const feelGoodFurniture = premium && furnitureFeelGoodHubEnabled(theme.l1Code);
  const feelGoodKids = premium && kidsFeelGoodHubEnabled(theme.l1Code);
  const feelGoodHub =
    feelGoodBeds ||
    feelGoodLiving ||
    feelGoodKitchen ||
    feelGoodLighting ||
    feelGoodDecor ||
    feelGoodSports ||
    feelGoodAppliances ||
    feelGoodSpiritual ||
    feelGoodElectronics ||
    feelGoodFurniture ||
    feelGoodKids;

  const withBgImage = feelGoodFurniture || feelGoodKids ? false : !premium || config.applyBgImage;

  const overlay = premium
    ? `to bottom right, rgba(255,255,255,0.92) 0%, ${theme.accentSoft} 55%, color-mix(in srgb, ${theme.accent} 8%, #fff) 100%`
    : `to bottom right, rgba(255,255,255,0.9) 0%, ${theme.accentSoft} 100%`;

  const heroClass = [
    'department-hub-hero relative overflow-hidden',
    feelGoodHub
      ? feelGoodBeds
        ? 'department-hub-hero--serene-feel-good bg-transparent'
        : feelGoodLiving
          ? 'department-hub-hero--linen-feel-good bg-transparent'
          : feelGoodKitchen
            ? 'department-hub-hero--market-feel-good bg-transparent'
            : feelGoodLighting
              ? 'department-hub-hero--glow-feel-good bg-transparent'
              : feelGoodDecor
                ? 'department-hub-hero--gallery-feel-good bg-transparent'
                : feelGoodSports
                  ? 'department-hub-hero--stadium-feel-good bg-transparent'
                  : feelGoodAppliances
                    ? 'department-hub-hero--showroom-feel-good bg-transparent'
                    : feelGoodSpiritual
                      ? 'department-hub-hero--sanctum-feel-good bg-transparent'
                      : feelGoodElectronics
                        ? 'department-hub-hero--pulse-feel-good bg-transparent'
                        : feelGoodFurniture
                          ? 'department-hub-hero--editorial-feel-good bg-transparent'
                          : feelGoodKids
                            ? 'department-hub-hero--playful-feel-good bg-transparent'
                            : 'department-hub-hero--glow-feel-good bg-transparent'
      : 'rounded-2xl border border-slate-200/80 bg-slate-50',
    premium ? `department-hub-hero--premium${config.sectionModifier}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      aria-labelledby="department-hero-heading"
      className={heroClass}
      data-department-hero={theme.l1Code}
      data-department-hero-layout={premium ? layout : 'standard'}
      style={{
        ['--department-accent' as string]: theme.accent,
        ['--department-accent-sky' as string]: '#0ea5e9',
        ...(withBgImage
          ? {
              backgroundImage: layeredDepartmentBackground(hubHeroBg, overlay),
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : {}),
      }}
    >
      <Variant
        theme={theme}
        title={title}
        subtitle={subtitle}
        eyebrow={eyebrow}
        ctaLabel={ctaLabel}
        exploreHref={exploreHref}
        trustLine={trustLine}
        premium={premium}
        hubHeroBg={hubHeroBg}
        heroImageUrl={heroImageUrl}
        l1Code={theme.l1Code}
        collections={collections}
        quickJump={quickJump}
      />
    </section>
  );
}
