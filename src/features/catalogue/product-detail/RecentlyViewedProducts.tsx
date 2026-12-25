'use client';

import { useEffect, useState } from 'react';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import { enrichRecentProductsToCards } from './enrich-recent-products';
import {
  parseRecentProducts,
  RECENT_PRODUCTS_STORAGE_KEY,
} from './recent-products';

type RecentlyViewedProductsProps = {
  /** Product href of the page being viewed, excluded from the rail. */
  currentHref: string;
};

/**
 * Recently viewed rail — hydrates local stubs into full ProductCards via BFF.
 */
export function RecentlyViewedProducts({ currentHref }: RecentlyViewedProductsProps) {
  const [products, setProducts] = useState<PlpProductCardView[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready'>('idle');

  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const stored = parseRecentProducts(
          window.localStorage.getItem(RECENT_PRODUCTS_STORAGE_KEY),
        );
        const recent = stored.filter((item) => item.href !== currentHref);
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
  }, [currentHref]);

  if (status === 'ready' && products.length === 0) return null;

  return (
    <section aria-labelledby="pdp-recent-title" className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-blue)]">
          Pick up where you left off
        </p>
        <h2
          id="pdp-recent-title"
          className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
        >
          Recently viewed
        </h2>
      </div>
      {status === 'loading' || status === 'idle' ? (
        <div className="flex gap-4 overflow-hidden" aria-label="Loading recently viewed">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-72 w-48 shrink-0 animate-pulse rounded-sm bg-slate-100 sm:w-56"
            />
          ))}
        </div>
      ) : (
        <ScrollCarousel ariaLabel="Recently viewed products">
          {products.map((product) => (
            <div key={product.id} className="w-48 shrink-0 sm:w-56" role="listitem">
              <ProductCard product={product} />
            </div>
          ))}
        </ScrollCarousel>
      )}
    </section>
  );
}
