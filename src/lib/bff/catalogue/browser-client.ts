import type { ProductPageResponse } from './types';

/** Browser-side product page fetch for cart line enrichment. */
export async function fetchProductPage(
  slug: string,
  signal?: AbortSignal,
): Promise<ProductPageResponse> {
  const response = await fetch(`/bff/v1/products/${encodeURIComponent(slug)}`, {
    credentials: 'include',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!response.ok) {
    throw new Error(`Product page failed with status ${response.status}`);
  }
  return (await response.json()) as ProductPageResponse;
}
