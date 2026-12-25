'use client';

import { useEffect, useMemo, useState } from 'react';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { fetchSearchProducts } from '@/lib/bff/search/browser-client';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import {
  enrichRecentProductsToCards,
  enrichSlugsToCards,
} from '@/features/catalogue/product-detail/enrich-recent-products';
import {
  parseRecentProducts,
  RECENT_PRODUCTS_STORAGE_KEY,
} from '@/features/catalogue/product-detail/recent-products';
import {
  CartCategoryDestinations,
  CartDealEnergyBand,
  type CartCategoryDestination,
  type CartDealDestination,
} from './CartDealEnergySections';

type CartSeed = {
  productId: string;
  title: string;
  brand: string;
};

type CartDiscoveryProps = {
  /** Product IDs already in the cart — excluded from rails. */
  excludeProductIds: string[];
  /** Seed product for “inspired by your cart” search (first cart line). */
  seed: CartSeed | null;
  /** Category merchandising with full PLP card fields (rating, MRP, delivery). */
  featuredProducts: PlpProductCardView[];
  /** Home-feed deal cards for the deal-energy band. */
  deals?: CartDealDestination[];
  /** Home-feed category destinations for browse/search. */
  categories?: CartCategoryDestination[];
};

/**
 * Amazon-style cart discovery with deal-energy theme + category destinations,
 * plus inspired / recent / featured ProductCard rails.
 */
export function CartDiscovery({
  excludeProductIds,
  seed,
  featuredProducts,
  deals = [],
  categories = [],
}: CartDiscoveryProps) {
  const excludeKey = excludeProductIds.slice().sort().join(',');
  const exclude = useMemo(
    () => new Set(excludeKey ? excludeKey.split(',') : []),
    [excludeKey],
  );
  const hasItems = Boolean(seed) || excludeProductIds.length > 0;

  return (
    <div className="mt-8 space-y-8">
      <CartDealEnergyBand hasItems={hasItems} deals={deals} />
      {seed ? (
        <InspiredByCartRail seed={seed} excludeKey={excludeKey} excludeProductIds={exclude} />
      ) : null}
      <RecentlyViewedCartRail excludeKey={excludeKey} excludeProductIds={exclude} />
      <FeaturedPicksRail
        products={featuredProducts.filter((item) => !exclude.has(item.id))}
        title={seed ? 'More to explore' : 'Deal picks for you'}
        subtitle={
          seed
            ? 'Popular picks while deals are still hot'
            : 'Fresh finds worth grabbing before they cool off'
        }
      />
      <CartCategoryDestinations categories={categories} deals={deals} />
    </div>
  );
}

function InspiredByCartRail({
  seed,
  excludeKey,
  excludeProductIds,
}: {
  seed: CartSeed;
  excludeKey: string;
  excludeProductIds: Set<string>;
}) {
  const [items, setItems] = useState<PlpProductCardView[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'empty'>('loading');

  useEffect(() => {
    const controller = new AbortController();
    const query = seed.brand?.trim() || seed.title.split(/\s+/).slice(0, 3).join(' ');

    void (async () => {
      try {
        setStatus('loading');
        const response = await fetchSearchProducts(
          { q: query, page: 1, pageSize: 16, brand: seed.brand || undefined },
          controller.signal,
        );
        const slugs = response.items
          .filter((item) => !excludeProductIds.has(item.id) && item.id !== seed.productId)
          .slice(0, 12)
          .map((item) => item.slug);
        const next = await enrichSlugsToCards(slugs, controller.signal);
        setItems(next);
        setStatus(next.length > 0 ? 'ready' : 'empty');
      } catch {
        if (!controller.signal.aborted) {
          setItems([]);
          setStatus('empty');
        }
      }
    })();

    return () => controller.abort();
  }, [seed.brand, seed.productId, seed.title, excludeKey, excludeProductIds]);

  if (status === 'empty') return null;

  return (
    <section aria-labelledby="cart-inspired-title" className="space-y-4">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brand-blue)]">
          Need anything else?
        </p>
        <h2
          id="cart-inspired-title"
          className="mt-1 text-lg font-bold tracking-tight text-slate-950 sm:text-xl"
        >
          Inspired by your cart
        </h2>
        <p className="mt-1 text-sm text-slate-500">Pairs well with {seed.title}</p>
      </div>
      {status === 'loading' ? (
        <RailSkeleton />
      ) : (
        <ProductRail products={items} ariaLabel="Inspired by your cart" />
      )}
    </section>
  );
}

function RecentlyViewedCartRail({
  excludeKey,
  excludeProductIds,
}: {
  excludeKey: string;
  excludeProductIds: Set<string>;
}) {
  const [products, setProducts] = useState<PlpProductCardView[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready'>('idle');

  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const stored = parseRecentProducts(
          window.localStorage.getItem(RECENT_PRODUCTS_STORAGE_KEY),
        );
        const recent = stored.filter((item) => !excludeProductIds.has(item.id));
        if (recent.length === 0) {
          setProducts([]);
          setStatus('ready');
          return;
        }
        setStatus('loading');
        const cards = await enrichRecentProductsToCards(recent, controller.signal);
        setProducts(cards);
        setStatus('ready');
      } catch {
        if (!controller.signal.aborted) {
          setProducts([]);
          setStatus('ready');
        }
      }
    })();
    return () => controller.abort();
  }, [excludeKey, excludeProductIds]);

  if (status === 'ready' && products.length === 0) return null;

  return (
    <section aria-labelledby="cart-recent-title" className="space-y-4">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brand-blue)]">
          Pick up where you left off
        </p>
        <h2
          id="cart-recent-title"
          className="mt-1 text-lg font-bold tracking-tight text-slate-950 sm:text-xl"
        >
          Recently viewed
        </h2>
      </div>
      {status === 'loading' || status === 'idle' ? (
        <RailSkeleton />
      ) : (
        <ProductRail products={products} ariaLabel="Recently viewed products" />
      )}
    </section>
  );
}

function FeaturedPicksRail({
  products,
  title,
  subtitle,
}: {
  products: PlpProductCardView[];
  title: string;
  subtitle: string;
}) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="cart-featured-title" className="space-y-4">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brand-accent)]">
          Featured recommendations
        </p>
        <h2
          id="cart-featured-title"
          className="mt-1 text-lg font-bold tracking-tight text-slate-950 sm:text-xl"
        >
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      <ProductRail products={products.slice(0, 16)} ariaLabel={title} />
    </section>
  );
}

function ProductRail({
  products,
  ariaLabel,
}: {
  products: PlpProductCardView[];
  ariaLabel: string;
}) {
  return (
    <div className="rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-5">
      <ScrollCarousel ariaLabel={ariaLabel}>
        {products.map((product) => (
          <div key={product.id} className="w-48 shrink-0 sm:w-56" role="listitem">
            <ProductCard product={product} />
          </div>
        ))}
      </ScrollCarousel>
    </div>
  );
}

function RailSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden" aria-label="Loading products">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="h-72 w-48 shrink-0 animate-pulse rounded-sm bg-slate-100 sm:w-56"
        />
      ))}
    </div>
  );
}
