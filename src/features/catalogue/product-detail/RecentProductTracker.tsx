'use client';

import { useEffect } from 'react';
import { recordRecentlyViewedProduct } from '@/lib/bff/customer/browser-client';
import { fetchSession } from '@/lib/bff/session/browser-client';
import {
  addRecentProduct,
  parseRecentProducts,
  RECENT_PRODUCTS_STORAGE_KEY,
  type RecentProduct,
} from './recent-products';

type RecentProductTrackerProps = {
  product: Omit<RecentProduct, 'viewedAt'>;
};

/** Records the visited product locally and on the server when signed in. */
export function RecentProductTracker({ product }: RecentProductTrackerProps) {
  useEffect(() => {
    try {
      const stored = parseRecentProducts(
        window.localStorage.getItem(RECENT_PRODUCTS_STORAGE_KEY),
      );
      const next = addRecentProduct(stored, { ...product, viewedAt: Date.now() });
      window.localStorage.setItem(RECENT_PRODUCTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private mode / storage quota — recently viewed is a progressive enhancement.
    }

    void (async () => {
      try {
        const session = await fetchSession();
        if (!session.authenticated) return;
        await recordRecentlyViewedProduct(
          product.id,
          product.href.replace(/^\/products\//, ''),
        );
      } catch {
        // Non-blocking — local history still works for guests.
      }
    })();
    // Track once per product page visit, keyed by href.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.href]);

  return null;
}
