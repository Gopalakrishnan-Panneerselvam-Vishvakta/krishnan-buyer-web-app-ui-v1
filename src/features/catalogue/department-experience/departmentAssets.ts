import { getAssetUrl } from '@/lib/assets';

/** Static art under `public/assets/categories-experience/` — see generate-department-experience-art.mjs. */
export const DEPARTMENT_ASSETS = {
  hubHeroBg: (l1Code: string) => `/assets/categories-experience/${l1Code}/hero-bg.svg`,
  /** Contained scene for hero art frames (kids storybook) — distinct from the full-bleed hero-bg banner. */
  hubHeroArt: (l1Code: string) => `/assets/categories-experience/${l1Code}/hero-art.svg`,
  hubTileBg: (l1Code: string) => `/assets/categories-experience/${l1Code}/tile-bg.svg`,
  collectionTileBg: (l1Code: string, slug: string) =>
    `/assets/categories-experience/${l1Code}/collections/${slug}-bg.svg`,
  collectionHeroArt: (l1Code: string, slug: string) =>
    `/assets/categories-experience/${l1Code}/collections/${slug}-hero.svg`,
  collectionChapterIcon: (l1Code: string, slug: string) =>
    `/assets/categories-experience/${l1Code}/collections/${slug}-icon.svg`,
  bedsHubHeroSide: (fileName: string) =>
    `/assets/categories-experience/beds-and-mattresses/${fileName}`,
  livingHubHeroSide: (fileName: string) =>
    `/assets/categories-experience/home-and-living-furnishings/${fileName}`,
  kitchenHubHeroSpot: (fileName: string) =>
    `/assets/categories-experience/kitchen-and-dining/${fileName}`,
  lightingHubHeroSpot: (fileName: string) =>
    `/assets/categories-experience/lighting/${fileName}`,
  decorHubHeroSpot: (fileName: string) =>
    `/assets/categories-experience/home-decor/${fileName}`,
  sportsHubHeroSpot: (fileName: string) =>
    `/assets/categories-experience/sports-and-fitness/${fileName}`,
  appliancesHubHeroSpot: (fileName: string) =>
    `/assets/categories-experience/home-appliances/${fileName}`,
  spiritualHubHeroSpot: (fileName: string) =>
    `/assets/categories-experience/spiritual-divine/${fileName}`,
  electronicsHubHeroSpot: (fileName: string) =>
    `/assets/categories-experience/electronics/${fileName}`,
  furnitureHubHeroSpot: (fileName: string) =>
    `/assets/categories-experience/furniture-home-and-office/${fileName}`,
  kidsHubHeroSpot: (fileName: string) =>
    `/assets/categories-experience/kids-exclusive/${fileName}`,
} as const;

export function departmentAssetUrl(relativePath: string): string {
  return getAssetUrl(relativePath);
}

export function departmentHubHeroBgUrl(l1Code: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.hubHeroBg(l1Code));
}

export function departmentHubHeroArtUrl(l1Code: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.hubHeroArt(l1Code));
}

export function departmentHubTileBgUrl(l1Code: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.hubTileBg(l1Code));
}

export function collectionTileBgUrl(l1Code: string, slug: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.collectionTileBg(l1Code, slug));
}

export function collectionHeroArtUrl(l1Code: string, slug: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.collectionHeroArt(l1Code, slug));
}

export function collectionChapterIconUrl(l1Code: string, slug: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.collectionChapterIcon(l1Code, slug));
}

export function bedsHubHeroSideUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.bedsHubHeroSide(fileName));
}

export function livingHubHeroSideUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.livingHubHeroSide(fileName));
}

export function kitchenHubHeroSpotUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.kitchenHubHeroSpot(fileName));
}

export function lightingHubHeroSpotUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.lightingHubHeroSpot(fileName));
}

export function decorHubHeroSpotUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.decorHubHeroSpot(fileName));
}

export function sportsHubHeroSpotUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.sportsHubHeroSpot(fileName));
}

export function appliancesHubHeroSpotUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.appliancesHubHeroSpot(fileName));
}

export function spiritualHubHeroSpotUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.spiritualHubHeroSpot(fileName));
}

export function electronicsHubHeroSpotUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.electronicsHubHeroSpot(fileName));
}

export function furnitureHubHeroSpotUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.furnitureHubHeroSpot(fileName));
}

export function kidsHubHeroSpotUrl(fileName: string): string {
  return departmentAssetUrl(DEPARTMENT_ASSETS.kidsHubHeroSpot(fileName));
}

export function layeredDepartmentBackground(svgUrl: string | undefined, gradientCss: string): string {
  if (svgUrl) {
    return `linear-gradient(${gradientCss}), url("${svgUrl}")`;
  }
  return `linear-gradient(${gradientCss})`;
}
