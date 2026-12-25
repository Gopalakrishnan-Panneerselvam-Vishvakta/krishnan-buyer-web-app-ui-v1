'use client';

import { useEffect } from 'react';
import { trackCategoryFallbackUsage } from './analytics';
import type { CategoryPageFallbackView } from '@/lib/bff/catalogue/types';

type CategoryDiscoveryAnalyticsProps = {
  categoryPath: string;
  fallback: CategoryPageFallbackView;
};

/** Fires `category_fallback_used` when resolver served default merchandising. */
export function CategoryDiscoveryAnalytics({
  categoryPath,
  fallback,
}: CategoryDiscoveryAnalyticsProps) {
  useEffect(() => {
    trackCategoryFallbackUsage(categoryPath, fallback);
  }, [categoryPath, fallback]);

  return null;
}
