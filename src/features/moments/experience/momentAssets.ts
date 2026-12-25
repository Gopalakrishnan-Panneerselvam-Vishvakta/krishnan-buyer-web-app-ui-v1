import { getAssetUrl } from '@/lib/assets';

/** Static art under `public/assets/moments/` — swap files without code changes (same paths). */
export const MOMENTS_ASSETS = {
  programHeroBg: '/assets/moments/program/hero-bg.svg',
  l1CardBg: (l1Code: string) => `/assets/moments/${l1Code}/card-bg.svg`,
  l1HubHeroBg: (l1Code: string) => `/assets/moments/${l1Code}/hero-bg.svg`,
  l1ChapterTileBg: (l1Code: string, chapterSlug: string) =>
    `/assets/moments/${l1Code}/chapters/${chapterSlug}-bg.svg`,
} as const;

export function momentAssetUrl(relativePath: string): string {
  return getAssetUrl(relativePath);
}

export function momentProgramHeroBgUrl(): string {
  return momentAssetUrl(MOMENTS_ASSETS.programHeroBg);
}

export function momentL1ProgramCardBgUrl(l1Code: string): string {
  return momentAssetUrl(MOMENTS_ASSETS.l1CardBg(l1Code));
}

export function momentL1HubHeroBgUrl(l1Code: string): string {
  return momentAssetUrl(MOMENTS_ASSETS.l1HubHeroBg(l1Code));
}

export function momentChapterTileBgUrl(l1Code: string, chapterSlug: string): string {
  return momentAssetUrl(MOMENTS_ASSETS.l1ChapterTileBg(l1Code, chapterSlug));
}

/** CSS `background-image` stack: optional SVG + gradient fallback for text contrast. */
export function layeredBackground(svgUrl: string | undefined, gradientCss: string): string {
  if (svgUrl) {
    return `linear-gradient(${gradientCss}), url("${svgUrl}")`;
  }
  return `linear-gradient(${gradientCss})`;
}
