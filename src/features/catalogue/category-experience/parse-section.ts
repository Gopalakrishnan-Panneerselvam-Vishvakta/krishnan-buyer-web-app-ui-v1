import type { CategorySection, CategorySectionType } from '@/lib/bff/catalogue/types';

const SECTION_TYPES = new Set<CategorySectionType>([
  'categoryGrid',
  'promoTiles',
  'productRail',
  'shopByRoom',
  'shopByStyle',
  'editorial',
  'buyingGuide',
  'faq',
  'relatedCategories',
]);

/** BFF may return loosely typed section maps; coerce into our union when possible. */
export function parseCategorySection(raw: unknown): CategorySection | null {
  if (!raw || typeof raw !== 'object') return null;
  const section = raw as Record<string, unknown>;
  const type = section.type;
  if (typeof type !== 'string' || !SECTION_TYPES.has(type as CategorySectionType)) {
    return null;
  }
  return raw as CategorySection;
}

export function parseCategorySections(raw: unknown): CategorySection[] {
  if (!Array.isArray(raw)) return [];
  return raw.map(parseCategorySection).filter((s): s is CategorySection => s != null);
}
