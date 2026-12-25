export const RECENT_PRODUCTS_STORAGE_KEY = 'buyer.recent-products.v1';
export const RECENT_PRODUCTS_LIMIT = 8;

export type RecentProduct = {
  id: string;
  title: string;
  brand: string;
  href: string;
  imageUrl: string;
  priceLabel: string;
  viewedAt: number;
};

function isRecentProduct(value: unknown): value is RecentProduct {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<RecentProduct>;
  return (
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    typeof item.brand === 'string' &&
    typeof item.href === 'string' &&
    item.href.startsWith('/products/') &&
    typeof item.imageUrl === 'string' &&
    typeof item.priceLabel === 'string' &&
    typeof item.viewedAt === 'number' &&
    Number.isFinite(item.viewedAt)
  );
}

export function parseRecentProducts(value: string | null): RecentProduct[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isRecentProduct).slice(0, RECENT_PRODUCTS_LIMIT);
  } catch {
    return [];
  }
}

export function addRecentProduct(
  products: RecentProduct[],
  product: RecentProduct,
): RecentProduct[] {
  return [product, ...products.filter((item) => item.href !== product.href)].slice(
    0,
    RECENT_PRODUCTS_LIMIT,
  );
}
