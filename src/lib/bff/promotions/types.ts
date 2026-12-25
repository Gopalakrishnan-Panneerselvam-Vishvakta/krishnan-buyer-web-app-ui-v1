import type { SearchFacetView, SearchProductHitView } from '../search/types';

export type DealCampaignView = {
  id: string;
  slug: string;
  title: string;
  description: string;
  badge: string;
  startsAt: string;
  endsAt: string;
  heroImageUrl: string;
  href: string;
  productCount: number;
  active: boolean;
};

export type DealsPageQuery = {
  campaign?: string;
  page?: number;
  pageSize?: number;
  sort?: string;
};

export type DealsPageResponse = {
  campaigns: DealCampaignView[];
  selectedCampaign: DealCampaignView | null;
  page: number;
  pageSize: number;
  total: number;
  sort: string;
  items: SearchProductHitView[];
  facets: SearchFacetView[];
};
