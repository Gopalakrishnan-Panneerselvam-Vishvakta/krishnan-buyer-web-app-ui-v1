import { getCategoryPlp, getHomeFeed, getProductPage } from '@/lib/bff/catalogue/client';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import { getWishlist } from '@/lib/bff/customer/client';
import { resolveMediaUrl } from '@/lib/assets';

function mapHomeCard(product: {
  id: string;
  slug: string;
  title: string;
  brand: string;
  imageUrl: string;
  priceLabel: string | null;
  href: string;
}): PlpProductCardView {
  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    brand: product.brand,
    thumbnailUrl: resolveMediaUrl(product.imageUrl),
    priceLabel: product.priceLabel,
    href: product.href,
    ratingAverage: null,
    ratingCount: 0,
    mrpLabel: '',
    discountLabel: '',
    dealBadge: '',
    badge: '',
    getItByLabel: '',
    shippingLabel: '',
  };
}

/** Seed inspired rail from the first saved item's category; fall back to home new arrivals. */
export async function loadWishlistFeaturedProducts(): Promise<PlpProductCardView[]> {
  try {
    const wishlist = await getWishlist({ page: 1, pageSize: 1 });
    const first = wishlist.items[0];
    if (first?.slug) {
      const detail = await getProductPage(first.slug).catch(() => null);
      const categoryPath =
        detail?.breadcrumbs?.at(-1)?.path || detail?.breadcrumbs?.[0]?.path || '';
      if (categoryPath) {
        const plp = await getCategoryPlp({ path: categoryPath, pageSize: 8 });
        if (plp.products.items.length > 0) return plp.products.items;
      }
      if (detail?.similarProducts?.length) {
        return detail.similarProducts.slice(0, 8);
      }
    }
  } catch {
    /* fall through */
  }

  try {
    const home = await getHomeFeed();
    return home.newArrivals.slice(0, 8).map(mapHomeCard);
  } catch {
    return [];
  }
}
