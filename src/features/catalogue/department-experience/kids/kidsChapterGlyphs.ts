/** Emoji glyphs for Kids Exclusive chapters — shared by hero chips and mosaic tiles. */
export const KIDS_CHAPTER_GLYPHS: Record<string, string> = {
  'kids-furniture': '🪑',
  'soft-toys': '🧸',
  'kids-tableware': '🍽️',
  'kids-storage': '📦',
  'kids-room-decor': '🌈',
  'baby-care': '🍼',
  'kids-safety': '🛡️',
  'kids-clothing-accessories': '🎒',
  'learning-and-play': '🧩',
  'kids-bedding': '🛏️',
};

export function kidsChapterGlyph(slug: string): string {
  return KIDS_CHAPTER_GLYPHS[slug] ?? '⭐';
}
