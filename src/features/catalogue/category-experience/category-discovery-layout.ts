import type { CategoryDiscoveryPageResponse } from '@/lib/bff/catalogue/types';

export function filterModuleHasControls(page: CategoryDiscoveryPageResponse): boolean {
  const module = page.filters;
  if (!module) return false;
  return module.sections.some((section) =>
    section.controls.some((control) => control.options.length > 0),
  );
}

/** True when the discovery shell renders a left filter column (desktop). */
export function categoryDiscoveryShowsFilters(page: CategoryDiscoveryPageResponse): boolean {
  const hasFilterModule = page.meta.features.filterModule && filterModuleHasControls(page);
  const legacyFacets = page.organic.legacyFacets ?? [];
  const showLegacyFacets = !hasFilterModule && legacyFacets.length > 0;
  return hasFilterModule || showLegacyFacets;
}
