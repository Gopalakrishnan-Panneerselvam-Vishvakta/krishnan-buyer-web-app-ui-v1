/**
 * Template-only media fallback: deterministic gradient + monogram from category code.
 * Never encodes business category names — only uses code hash for color variation.
 */

const GRADIENTS = [
  'from-[#0a5aa8]/20 via-[#e8f2fb] to-[#cfe4f7]',
  'from-[#0d9488]/15 via-[#ecfdf5] to-[#ccfbf1]',
  'from-[#7c3aed]/15 via-[#f5f3ff] to-[#ede9fe]',
  'from-[#b45309]/15 via-[#fff7ed] to-[#ffedd5]',
  'from-[#be123c]/12 via-[#fff1f2] to-[#ffe4e6]',
  'from-[#0369a1]/18 via-[#f0f9ff] to-[#e0f2fe]',
] as const;

function hashCode(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

/**
 * When merchandising sends no media, fall back to the conventional generated
 * banner path for the department code (see scripts/generate-category-sponsor-art.mjs).
 */
export function departmentMediaUrl(
  bannerUrl: string,
  thumbnailUrl: string,
  code?: string,
): string {
  const authored = bannerUrl?.trim() || thumbnailUrl?.trim();
  if (authored) return authored;
  if (code?.trim()) {
    return `/assets/categories/tiles/dept-${code.trim()}.svg`;
  }
  return '';
}

export function departmentFallbackGradient(code: string): string {
  return GRADIENTS[hashCode(code) % GRADIENTS.length] ?? GRADIENTS[0];
}

export function departmentMonogram(name: string): string {
  const parts = name
    .trim()
    .split(/[^A-Za-z0-9]+/)
    .filter((part) => part.length > 0);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]!.slice(0, 1)}${parts[1]!.slice(0, 1)}`.toUpperCase();
}

/**
 * Calmer editorial rhythm: two larger cards per sequence of five
 * (spotlight + featured), then three standard cards. Position-based;
 * authored emphasis can still elevate a card.
 */
export function mosaicSpanClass(index: number, emphasis: string): string {
  const slot = index % 5;
  if (emphasis === 'spotlight' || slot === 0) {
    return 'col-span-12 sm:col-span-12 lg:col-span-7';
  }
  if (emphasis === 'featured' || slot === 1) {
    return 'col-span-12 sm:col-span-6 lg:col-span-5';
  }
  return 'col-span-12 sm:col-span-6 lg:col-span-4';
}

export function mosaicHeightClass(index: number, emphasis: string): string {
  const slot = index % 5;
  if (emphasis === 'spotlight' || slot === 0) {
    return 'min-h-[17rem] sm:min-h-[19rem] lg:min-h-[21rem]';
  }
  if (emphasis === 'featured' || slot === 1) {
    return 'min-h-[15.5rem] sm:min-h-[17rem]';
  }
  return 'min-h-[14.5rem] sm:min-h-[15.5rem]';
}
