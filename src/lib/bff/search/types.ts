import type { SearchFilterModuleView } from './filter-types';

export type SearchFacetValueView = {
  value: string;
  count: number;
};

export type SearchFacetView = {
  id: string;
  label: string;
  values: SearchFacetValueView[];
};

export type SearchProductHitView = {
  id: string;
  slug: string;
  title: string;
  brand: string;
  brandSlug: string;
  sellerId: string;
  sellerSlug: string;
  thumbnailUrl: string;
  priceLabel: string | null;
  priceMinor: number | null;
  href: string;
  ratingAverage: number | null;
  ratingCount: number;
};

export type SearchSort =
  | 'relevance'
  | 'price_asc'
  | 'price_desc'
  | 'rating_desc'
  | 'title_asc'
  | 'title_desc'
  | string;

export type SearchQueryResponse = {
  query: string;
  page: number;
  pageSize: number;
  total: number;
  sort: SearchSort;
  items: SearchProductHitView[];
  facets: SearchFacetView[];
};

export type SearchIntentView = {
  normalizedQuery: string;
  primaryCategoryId: string | null;
  facetProfileId: string;
  confidence: number;
  displayCategory: string | null;
};

export type SponsoredAdvertiserView = {
  type: 'brand' | 'seller' | 'house';
  name: string;
  logoUrl: string | null;
};

export type SponsoredTrackingView = {
  impressionToken: string;
  clickToken: string;
};

export type SponsoredZoneView = {
  slotId: string;
  campaignId: string;
  advertiser: SponsoredAdvertiserView;
  headline: string;
  subcopy: string | null;
  mediaUrl: string | null;
  products: SearchProductHitView[];
  disclosure: string;
  tracking?: SponsoredTrackingView | null;
  layout?: 'hero_full' | 'products_strip' | null;
};

export type SearchExperimentView = {
  experimentId: string;
  variant: 'hero_full' | 'products_strip';
};

export type SearchPersonalizationView = {
  shopperId: string;
  memberTier: 'guest' | 'silver' | 'gold';
  recentlyViewedSlugs: string[];
  adBoostApplied: boolean;
};

export type SearchPageCacheMetaView = {
  hit: boolean;
  ttlSeconds: number;
  source: 'origin' | 'memory' | 'redis';
};

export type SearchPageMetaView = {
  cache?: SearchPageCacheMetaView | null;
  degraded?: boolean;
  degradedReason?: string | null;
  features?: {
    sponsoredZone: boolean;
  };
};

export type SearchPageResponse = {
  intent: SearchIntentView;
  sponsored: SponsoredZoneView | null;
  organic: SearchQueryResponse;
  filters?: SearchFilterModuleView | null;
  experiments?: SearchExperimentView | null;
  personalization?: SearchPersonalizationView | null;
  meta?: SearchPageMetaView | null;
};

export type SearchSuggestResponse = {
  query: string;
  suggestions: string[];
  products: SearchProductHitView[];
};

export type SearchQuery = {
  q: string;
  page?: number;
  pageSize?: number;
  categoryId?: string;
  category?: string;
  brand?: string;
  brands?: string[];
  sellerSlug?: string;
  dealId?: string;
  sort?: SearchSort;
  minPrice?: number;
  maxPrice?: number;
};

/** Named price bands the search index buckets `price` facet values into. */
export const PRICE_BAND_LABELS: Record<string, string> = {
  '0-999': 'Under ₹999',
  '1000-2999': '₹1,000 – ₹2,999',
  '3000-9999': '₹3,000 – ₹9,999',
  '10000+': '₹10,000 and above',
  '0-14999': 'Under ₹15,000',
  '15000-34999': '₹15,000 – ₹34,999',
  '35000-59999': '₹35,000 – ₹59,999',
  '60000+': '₹60,000 and above',
  '0-4999': 'Under ₹5,000',
  '5000-14999': '₹5,000 – ₹14,999',
  '15000-29999': '₹15,000 – ₹29,999',
  '30000+': '₹30,000 and above',
  '3 seater': '3 seater',
  '5+ seater': '5+ seater',
  Rectangle: 'Rectangle',
  Round: 'Round',
  Grey: 'Grey',
  Brown: 'Brown',
  Beige: 'Beige',
  Black: 'Black',
  White: 'White',
};

export function parsePriceBand(value: string): { minPrice?: number; maxPrice?: number } {
  if (value.endsWith('+')) {
    const min = Number.parseInt(value.slice(0, -1), 10);
    return Number.isFinite(min) ? { minPrice: min } : {};
  }
  const [minRaw, maxRaw] = value.split('-');
  const min = Number.parseInt(minRaw ?? '', 10);
  const max = Number.parseInt(maxRaw ?? '', 10);
  return {
    ...(Number.isFinite(min) ? { minPrice: min } : {}),
    ...(Number.isFinite(max) ? { maxPrice: max } : {}),
  };
}

export const SEARCH_SORT_OPTIONS: Array<{ value: SearchSort; label: string }> = [
  { value: 'relevance', label: 'Featured' },
  { value: 'rating_desc', label: 'Customer rating' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
  { value: 'title_asc', label: 'Name A–Z' },
  { value: 'title_desc', label: 'Name Z–A' },
];
