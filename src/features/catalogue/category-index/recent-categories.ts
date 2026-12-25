export const RECENT_CATEGORIES_STORAGE_KEY = 'buyer.recent-categories.v1';
export const RECENT_CATEGORIES_LIMIT = 6;

export type RecentCategory = {
  id: string;
  name: string;
  path: string;
  imageUrl: string;
  viewedAt: number;
};

function isRecentCategory(value: unknown): value is RecentCategory {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<RecentCategory>;
  return (
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.path === 'string' &&
    item.path.startsWith('/categories/') &&
    typeof item.imageUrl === 'string' &&
    typeof item.viewedAt === 'number' &&
    Number.isFinite(item.viewedAt)
  );
}

export function parseRecentCategories(value: string | null): RecentCategory[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isRecentCategory).slice(0, RECENT_CATEGORIES_LIMIT);
  } catch {
    return [];
  }
}

export function addRecentCategory(
  categories: RecentCategory[],
  category: RecentCategory,
): RecentCategory[] {
  return [
    category,
    ...categories.filter((item) => item.path !== category.path),
  ].slice(0, RECENT_CATEGORIES_LIMIT);
}
