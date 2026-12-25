import { getAssetUrl } from '@/lib/assets';

/** Static art under `public/assets/offers/` — generator lands in OP13. */
export const OFFERS_ASSETS = {
  programHeroBg: '/assets/offers/program/hero-bg.svg',
  l1HubHeroBg: (l1Code: string) => `/assets/offers/${l1Code}/hero-bg.svg`,
  l1PillarBg: (l1Code: string) => `/assets/offers/${l1Code}/pillar-bg.svg`,
  subsectionTileBg: (l1Code: string, slug: string) =>
    `/assets/offers/${l1Code}/subsections/${slug}-bg.svg`,
  subsectionHeroArt: (l1Code: string, slug: string) =>
    `/assets/offers/${l1Code}/subsections/${slug}-hero.svg`,
} as const;

export function offerAssetUrl(relativePath: string): string {
  return getAssetUrl(relativePath);
}

export function offerProgramHeroBgUrl(): string {
  return offerAssetUrl(OFFERS_ASSETS.programHeroBg);
}

export function offerL1HubHeroBgUrl(l1Code: string): string {
  return offerAssetUrl(OFFERS_ASSETS.l1HubHeroBg(l1Code));
}

export function offerSubsectionTileBgUrl(l1Code: string, slug: string): string {
  return offerAssetUrl(OFFERS_ASSETS.subsectionTileBg(l1Code, slug));
}

export function offerSubsectionHeroArtUrl(l1Code: string, slug: string): string {
  return offerAssetUrl(OFFERS_ASSETS.subsectionHeroArt(l1Code, slug));
}

export function layeredOfferBackground(svgUrl: string | undefined, gradientCss: string): string {
  if (svgUrl) {
    return `linear-gradient(${gradientCss}), url("${svgUrl}")`;
  }
  return `linear-gradient(${gradientCss})`;
}
