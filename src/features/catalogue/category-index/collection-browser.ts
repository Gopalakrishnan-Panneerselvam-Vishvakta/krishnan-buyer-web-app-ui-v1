import type { CategoryIndexCollectionView } from '@/lib/bff/catalogue/types';

export type CollectionSort = 'featured' | 'name_asc' | 'most_items';

export const COLLECTION_SORT_OPTIONS: Array<{ value: CollectionSort; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'name_asc', label: 'Name: A to Z' },
  { value: 'most_items', label: 'Most sub-collections' },
];

export type DepartmentChip = {
  code: string;
  name: string;
  count: number;
};

/** Filter chips derived from the collections themselves, in API department order. */
export function buildDepartmentChips(
  collections: CategoryIndexCollectionView[],
): DepartmentChip[] {
  const chips: DepartmentChip[] = [];
  const byCode = new Map<string, DepartmentChip>();
  for (const collection of collections) {
    const existing = byCode.get(collection.departmentCode);
    if (existing) {
      existing.count += 1;
    } else {
      const chip = {
        code: collection.departmentCode,
        name: collection.departmentName,
        count: 1,
      };
      byCode.set(collection.departmentCode, chip);
      chips.push(chip);
    }
  }
  return chips;
}

export function browseCollections(
  collections: CategoryIndexCollectionView[],
  options: { departmentCode: string; query: string; sort: CollectionSort },
): CategoryIndexCollectionView[] {
  const query = options.query.trim().toLowerCase();
  let result = collections;

  if (options.departmentCode) {
    result = result.filter((c) => c.departmentCode === options.departmentCode);
  }
  if (query) {
    result = result.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.departmentName.toLowerCase().includes(query),
    );
  }

  if (options.sort === 'name_asc') {
    result = [...result].sort((a, b) => a.name.localeCompare(b.name));
  } else if (options.sort === 'most_items') {
    result = [...result].sort(
      (a, b) => b.childCount - a.childCount || a.name.localeCompare(b.name),
    );
  }
  // 'featured' keeps API (merchandised department) order.
  return result;
}
