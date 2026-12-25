/**
 * Category PLP discovery shell (Phase 3).
 * Set NEXT_PUBLIC_CATEGORY_DISCOVERY_PAGE=1 to load `/categories/discovery-page`.
 */
export function isCategoryDiscoveryPageEnabled(): boolean {
  const raw = process.env.NEXT_PUBLIC_CATEGORY_DISCOVERY_PAGE;
  if (raw == null || raw === '') return false;
  return raw === '1' || raw.toLowerCase() === 'true';
}
