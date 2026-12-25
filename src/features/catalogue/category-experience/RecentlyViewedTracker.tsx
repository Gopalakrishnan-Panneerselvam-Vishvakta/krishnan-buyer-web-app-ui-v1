'use client';

import { useEffect } from 'react';
import {
  addRecentCategory,
  parseRecentCategories,
  RECENT_CATEGORIES_STORAGE_KEY,
} from '@/features/catalogue/category-index/recent-categories';

type RecentlyViewedTrackerProps = {
  category: {
    id: string;
    name: string;
    path: string;
    imageUrl: string;
  };
};

/** Records category detail visits locally; no identity or browsing data leaves the device. */
export function RecentlyViewedTracker({ category }: RecentlyViewedTrackerProps) {
  useEffect(() => {
    try {
      const current = parseRecentCategories(
        window.localStorage.getItem(RECENT_CATEGORIES_STORAGE_KEY),
      );
      const next = addRecentCategory(current, {
        ...category,
        viewedAt: Date.now(),
      });
      window.localStorage.setItem(RECENT_CATEGORIES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage may be unavailable in private browsing; category navigation still works.
    }
  }, [category]);

  return null;
}
