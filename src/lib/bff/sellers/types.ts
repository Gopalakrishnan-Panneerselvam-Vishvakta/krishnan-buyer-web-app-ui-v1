import type { SearchFacetView, SearchProductHitView } from '../search/types';

export type SellerMetricsView = {
  onTimeDeliveryPercent: number;
  responseTimeHours: number;
  orderFulfillmentPercent: number;
};

export type SellerPoliciesView = {
  returns: string;
  shipping: string;
  warranty: string;
};

export type SellerProfileView = {
  slug: string;
  sellerId: string;
  name: string;
  tagline: string;
  description: string;
  logoUrl: string;
  locationLabel: string;
  ratingAverage: number;
  ratingCount: number;
  metrics: SellerMetricsView;
  policies: SellerPoliciesView;
  href: string;
};

export type SellerStorefrontQuery = {
  slug: string;
  page?: number;
  pageSize?: number;
  sort?: string;
};

export type SellerStorefrontResponse = {
  seller: SellerProfileView;
  page: number;
  pageSize: number;
  total: number;
  sort: string;
  items: SearchProductHitView[];
  facets: SearchFacetView[];
};
