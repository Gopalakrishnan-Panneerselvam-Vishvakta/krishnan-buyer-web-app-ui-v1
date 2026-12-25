import type { SearchProductHitView } from '../search/types';

export type RecommendationsResponse = {
  productId: string;
  strategy: string;
  items: SearchProductHitView[];
};
