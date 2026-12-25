/**
 * Category discovery page — BFF/UI contract (Phase 0).
 * Composed PLP parity with SearchPageResponse.
 *
 * @see CATEGORY-PLP-DISCOVERY-PLAN.md
 */

import type { SearchFilterModuleView } from '../search/filter-types';
import type { SponsoredZoneView } from '../search/types';
import type {
  AppliedFacetView,
  CategoryHeroView,
  CategoryIntroView,
  CategoryPageFallbackView,
  CategoryPageTemplate,
  CategorySection,
  CategorySeoView,
  FacetGroupView,
  PlpCategoryView,
  PlpProductCardView,
  PlpSort,
  SortOptionView,
} from './types';

export const CATEGORY_DISCOVERY_CONTRACT_VERSION = 1 as const;

export type CategoryDiscoveryRouteKind =
  | 'index'
  | 'department_landing'
  | 'guided_collection'
  | 'leaf_plp'
  | 'experience_hub'
  | 'experience_chapter'
  | 'classic_plp_escape';

export type CategoryEmptyReason =
  | 'none'
  | 'no_inventory'
  | 'filters_too_narrow'
  | 'category_unpublished';

export type CategoryDiscoveryFeaturesView = {
  filterModule: boolean;
  sponsoredZone: boolean;
  fallbackRails: boolean;
};

export type CategoryDiscoveryMetaView = {
  contractVersion: typeof CATEGORY_DISCOVERY_CONTRACT_VERSION;
  routeKind: CategoryDiscoveryRouteKind;
  emptyReason: CategoryEmptyReason;
  degraded?: boolean;
  degradedReason?: string | null;
  features: CategoryDiscoveryFeaturesView;
  fallback: CategoryPageFallbackView;
  merchandisingStatus: 'none' | 'draft' | 'published';
};

export type CategoryDiscoveryContextView = {
  category: PlpCategoryView;
  breadcrumbs: PlpCategoryView[];
  children: PlpCategoryView[];
  template: CategoryPageTemplate;
  seo: CategorySeoView;
};

export type CategoryDiscoveryMerchandisingView = {
  intro: CategoryIntroView;
  hero: CategoryHeroView;
};

export type CategoryFallbackRailKind =
  | 'parent_collection'
  | 'sibling_categories'
  | 'search_shelf'
  | 'bestsellers'
  | 'merchandising';

export type CategoryFallbackRailView = {
  id: string;
  kind: CategoryFallbackRailKind;
  title: string;
  subtitle: string;
  products?: PlpProductCardView[];
  categories?: PlpCategoryView[];
  searchHref?: string;
};

export type CategoryDiscoveryEmptyStateView = {
  title: string;
  message: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export type CategoryDiscoveryOrganicView = {
  items: PlpProductCardView[];
  page: number;
  pageSize: number;
  total: number;
  sort: PlpSort | string;
  sortOptions: SortOptionView[];
  /** @deprecated Remove after filter module migration. */
  legacyFacets?: FacetGroupView[];
  legacyAppliedFacets?: AppliedFacetView[];
};

export type CategoryDiscoveryPageResponse = {
  context: CategoryDiscoveryContextView;
  merchandising: CategoryDiscoveryMerchandisingView;
  filters: SearchFilterModuleView | null;
  sponsored: SponsoredZoneView | null;
  organic: CategoryDiscoveryOrganicView;
  fallbackRails: CategoryFallbackRailView[];
  emptyState: CategoryDiscoveryEmptyStateView | null;
  sections: CategorySection[];
  plpFooterSections?: CategorySection[];
  meta: CategoryDiscoveryMetaView;
};

/** Same query surface as CategoryPageQuery — shared URL builder in Phase 3. */
export type CategoryDiscoveryPageQuery = {
  path: string;
  page?: number;
  pageSize?: number;
  sort?: PlpSort | string;
  preview?: boolean;
  facets?: Record<string, string[]>;
};
