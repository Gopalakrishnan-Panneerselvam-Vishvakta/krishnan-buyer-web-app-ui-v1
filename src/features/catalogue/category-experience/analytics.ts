/**
 * Category experience analytics hooks.
 *
 * Events are no-ops until consent/privacy requirements are defined.
 * Call sites should use these helpers so instrumentation can be enabled later
 * without rewriting templates.
 */

import type { CategoryEmptyReason } from '@/lib/bff/catalogue/types';

export type CategoryAnalyticsEvent =
  | {
      name: 'category_section_impression';
      categoryPath: string;
      sectionId: string;
      sectionType: string;
    }
  | {
      name: 'category_section_click';
      categoryPath: string;
      sectionId: string;
      sectionType: string;
      targetHref: string;
    }
  | {
      name: 'category_subcategory_click';
      categoryPath: string;
      childPath: string;
    }
  | {
      name: 'category_filter_apply';
      categoryPath: string;
      facetId: string;
      value: string;
    }
  | {
      name: 'category_filter_clear';
      categoryPath: string;
    }
  | {
      name: 'category_product_click';
      categoryPath: string;
      productId: string;
    }
  | {
      name: 'category_zero_results';
      categoryPath: string;
      appliedFacetCount: number;
      emptyReason?: CategoryEmptyReason;
    }
  | {
      name: 'category_fallback_used';
      categoryPath: string;
      usedFallbackIntro: boolean;
      usedFallbackHero: boolean;
      usedFallbackSections: boolean;
    };

export function trackCategoryEvent(_event: CategoryAnalyticsEvent): void {
  // Intentionally empty until analytics consent + vendor wiring land.
}

export function trackCategoryFallbackUsage(
  categoryPath: string,
  fallback: {
    usedFallbackIntro: boolean;
    usedFallbackHero: boolean;
    usedFallbackSections: boolean;
  },
): void {
  if (
    fallback.usedFallbackIntro ||
    fallback.usedFallbackHero ||
    fallback.usedFallbackSections
  ) {
    trackCategoryEvent({
      name: 'category_fallback_used',
      categoryPath,
      ...fallback,
    });
  }
}
