import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AccountDashboard } from '@/features/account/components/AccountDashboard';
import {
  parseAccountView,
  parseOrdersSegment,
} from '@/features/account/config/accountViews';
import type {
  CartCategoryDestination,
  CartDealDestination,
} from '@/features/cart/CartDealEnergySections';
import { loadWishlistFeaturedProducts } from '@/features/wishlist/loadWishlistFeaturedProducts';
import { resolveMediaUrl } from '@/lib/assets';
import { getCategoryPage, getHomeFeed } from '@/lib/bff/catalogue/client';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import { getAddresses, getWishlist } from '@/lib/bff/customer/client';
import type { AddressView, WishlistItemView } from '@/lib/bff/customer/types';
import { getOrders } from '@/lib/bff/orders/client';
import type { OrderView } from '@/lib/bff/orders/types';
import { getReturns } from '@/lib/bff/returns/client';
import type { ReturnView } from '@/lib/bff/returns/types';
import { getSession } from '@/lib/bff/session/client';
import { buildPrivatePageMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildPrivatePageMetadata('Your account', {
    description: 'Manage your Eythal account, orders, wishlist, cart, and preferences.',
    path: '/account',
  });
}

const CART_FEATURED_PATHS = [
  '/categories/furniture-home-and-office',
  '/categories/kitchen-and-dining',
  '/categories/home-decor',
] as const;

async function loadCartMerchandising(): Promise<{
  featuredProducts: PlpProductCardView[];
  deals: CartDealDestination[];
  categories: CartCategoryDestination[];
}> {
  try {
    const [pages, home] = await Promise.all([
      Promise.all(
        CART_FEATURED_PATHS.map((path) =>
          getCategoryPage({ path, page: 1, pageSize: 12 }).catch(() => null),
        ),
      ),
      getHomeFeed().catch(() => null),
    ]);

    const seen = new Set<string>();
    const featuredProducts: PlpProductCardView[] = [];
    for (const page of pages) {
      for (const item of page?.products.items ?? []) {
        if (seen.has(item.id)) continue;
        seen.add(item.id);
        featuredProducts.push({
          ...item,
          thumbnailUrl: resolveMediaUrl(item.thumbnailUrl),
        });
      }
    }

    return {
      featuredProducts: featuredProducts.slice(0, 24),
      deals: (home?.dealCards ?? []).map((deal) => ({
        id: deal.id,
        title: deal.title,
        subtitle: deal.subtitle,
        badge: deal.badge,
        href: deal.href,
        imageSrc: resolveMediaUrl(deal.imageUrl),
      })),
      categories: (home?.featuredCategories ?? []).slice(0, 8).map((category) => ({
        id: category.id,
        name: category.name,
        href: category.path || `/categories/${category.slug}`,
        imageSrc: resolveMediaUrl(category.imageUrl),
      })),
    };
  } catch {
    return { featuredProducts: [], deals: [], categories: [] };
  }
}

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string | string[]; segment?: string | string[] }>;
}) {
  let session = null;
  try {
    session = await getSession();
  } catch {
    session = null;
  }

  if (!session?.authenticated || !session.customer) {
    redirect('/login?returnUrl=%2Faccount');
  }

  const params = await searchParams;
  const view = parseAccountView(params.view);
  const ordersSegment = parseOrdersSegment(params.segment, params.view);
  const { displayName } = session.customer;

  const [
    ordersResult,
    wishlistResult,
    addressesResult,
    returnsResult,
    wishlistFeatured,
    cartMerch,
  ] = await Promise.all([
    getOrders().then(
      (value) => ({ status: 'fulfilled' as const, value }),
      () => ({ status: 'rejected' as const }),
    ),
    getWishlist().then(
      (value) => ({ status: 'fulfilled' as const, value }),
      () => ({ status: 'rejected' as const }),
    ),
    getAddresses().then(
      (value) => ({ status: 'fulfilled' as const, value }),
      () => ({ status: 'rejected' as const }),
    ),
    getReturns().then(
      (value) => ({ status: 'fulfilled' as const, value }),
      () => ({ status: 'rejected' as const }),
    ),
    loadWishlistFeaturedProducts().catch(() => [] as PlpProductCardView[]),
    loadCartMerchandising(),
  ]);

  const orders: OrderView[] =
    ordersResult.status === 'fulfilled' ? ordersResult.value.items : [];
  const wishlist: WishlistItemView[] =
    wishlistResult.status === 'fulfilled' ? wishlistResult.value.items : [];
  const addresses: AddressView[] =
    addressesResult.status === 'fulfilled' ? addressesResult.value.items : [];
  const returns: ReturnView[] =
    returnsResult.status === 'fulfilled' ? returnsResult.value.items : [];

  return (
    <AccountDashboard
      view={view}
      displayName={displayName}
      orders={orders}
      wishlist={wishlist}
      addresses={addresses}
      returns={returns}
      authenticationLevel={session.session?.authenticationLevel}
      sessionExpiresAt={session.session?.expiresAt}
      ordersSegment={ordersSegment}
      commerceEmbed={{
        wishlistFeatured,
        cartFeatured: cartMerch.featuredProducts,
        cartDeals: cartMerch.deals,
        cartCategories: cartMerch.categories,
      }}
    />
  );
}
