/**
 * Search experience feature toggles (Phase 4).
 * Set NEXT_PUBLIC_SEARCH_SPONSORED_ZONE=0 to hide sponsored shelf in the buyer UI.
 */
export function isSearchSponsoredZoneEnabled(): boolean {
  const raw = process.env.NEXT_PUBLIC_SEARCH_SPONSORED_ZONE;
  if (raw == null || raw === '') return true;
  return raw !== '0' && raw.toLowerCase() !== 'false';
}
