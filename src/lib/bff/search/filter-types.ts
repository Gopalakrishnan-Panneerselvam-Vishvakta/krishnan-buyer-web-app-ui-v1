/**
 * SSR search filter module — mirrors mock gateway / BFF contract (Phase 0).
 * UI imports these when implementing SearchFilterModule (Phase 3).
 */

export type FilterControlType =
  | "multi_select"
  | "single_select"
  | "price_bands"
  | "brand_multi"
  | "category_single"
  | "category_id";

export type SearchFilterOptionView = {
  value: string;
  label: string;
  count: number;
  selected: boolean;
  disabled: boolean;
};

export type SearchFilterControlView = {
  id: string;
  label: string;
  controlType: FilterControlType;
  paramKey: string;
  multi: boolean;
  options: SearchFilterOptionView[];
};

export type SearchFilterSectionView = {
  id: string;
  label: string;
  controls: SearchFilterControlView[];
};

export type SearchAppliedFilterChipView = {
  controlId: string;
  paramKey: string;
  value: string;
  label: string;
};

export type SearchFilterCatalogCacheMetaView = {
  hit: boolean;
  source: "redis" | "memory" | "origin";
  ttlSeconds: number;
};

export type SearchFilterModuleView = {
  profileId: string;
  profileLabel: string;
  catalogVersion: number;
  sections: SearchFilterSectionView[];
  applied: SearchAppliedFilterChipView[];
  meta: {
    catalogCache: SearchFilterCatalogCacheMetaView;
  };
};
