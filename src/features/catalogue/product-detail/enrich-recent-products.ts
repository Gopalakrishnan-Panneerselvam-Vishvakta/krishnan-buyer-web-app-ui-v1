import { resolveMediaUrl } from '@/lib/assets';
import { fetchProductPage } from '@/lib/bff/catalogue/browser-client';
import type { PlpProductCardView, ProductPageResponse } from '@/lib/bff/catalogue/types';
import type { RecentProduct } from './recent-products';

/** Maps a BFF product page into the shared dense listing card model. */
export function productPageToPlpCard(page: ProductPageResponse): PlpProductCardView {
  const product = page.product;
  const primary =
    product.media.find((item) => item.primary && item.kind !== 'video') ??
    product.media.find((item) => item.kind !== 'video') ??
    product.media[0];

  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    brand: product.brand,
    thumbnailUrl: primary?.url ? resolveMediaUrl(primary.url) : '',
    priceLabel: product.priceLabel || null,
    href: `/products/${product.slug}`,
    ratingAverage: page.rating?.average ?? null,
    ratingCount: page.rating?.count ?? 0,
    mrpLabel: product.mrpLabel ?? '',
    discountLabel: product.discountLabel ?? '',
    dealBadge: product.dealBadge ?? '',
    badge: product.badges?.[0] ?? '',
    getItByLabel: '',
    shippingLabel: page.delivery?.etaLabel ?? '',
  };
}

function slugFromRecent(product: RecentProduct): string {
  return product.href.replace(/^\/products\//, '').replace(/\/$/, '');
}

/**
 * Hydrates local recently-viewed stubs into full PLP cards via BFF → mock/cloud API.
 * Failed fetches fall back to the stored stub so the rail still renders.
 */
export async function enrichRecentProductsToCards(
  products: RecentProduct[],
  signal?: AbortSignal,
): Promise<PlpProductCardView[]> {
  const results = await Promise.all(
    products.map(async (product) => {
      const slug = slugFromRecent(product);
      try {
        const page = await fetchProductPage(slug, signal);
        return productPageToPlpCard(page);
      } catch {
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
        return {
          id: product.id,
          slug,
          title: product.title,
          brand: product.brand,
          thumbnailUrl: product.imageUrl ? resolveMediaUrl(product.imageUrl) : '',
          priceLabel: product.priceLabel || null,
          href: product.href,
          ratingAverage: null,
          ratingCount: 0,
          mrpLabel: '',
          discountLabel: '',
          dealBadge: '',
          badge: '',
          getItByLabel: '',
          shippingLabel: '',
        } satisfies PlpProductCardView;
      }
    }),
  );
  return results;
}

/** Hydrates arbitrary product slugs into full PLP cards (e.g. search-inspired rails). */
export async function enrichSlugsToCards(
  slugs: string[],
  signal?: AbortSignal,
): Promise<PlpProductCardView[]> {
  const unique = [...new Set(slugs.filter(Boolean))];
  const results = await Promise.all(
    unique.map(async (slug) => {
      try {
        const page = await fetchProductPage(slug, signal);
        return productPageToPlpCard(page);
      } catch {
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
        return null;
      }
    }),
  );
  return results.filter((item): item is PlpProductCardView => item != null);
}
