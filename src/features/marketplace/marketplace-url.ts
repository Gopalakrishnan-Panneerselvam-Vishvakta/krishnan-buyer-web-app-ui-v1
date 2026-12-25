export type MarketplaceQueryState = {
  page?: number;
  sort?: string;
  campaign?: string;
};

/** Shared URL-state builder for the deals / brand / seller storefront pages. */
export function buildMarketplaceHref(basePath: string, state: MarketplaceQueryState): string {
  const params = new URLSearchParams();
  if (state.campaign) params.set('campaign', state.campaign);
  if (state.sort && state.sort !== 'relevance') params.set('sort', state.sort);
  if (state.page && state.page > 1) params.set('page', String(state.page));
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function parseMarketplacePage(value: string | undefined): number {
  const n = Number.parseInt(value ?? '1', 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}
