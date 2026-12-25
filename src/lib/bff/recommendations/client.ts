import 'server-only';

import { bffFetch } from '../http';
import { BFF_API_PREFIX } from '../contract';
import type { RecommendationsResponse } from './types';

export async function getRecommendations(
  productId: string,
  limit = 8,
  contextTitle?: string,
): Promise<RecommendationsResponse> {
  const params = new URLSearchParams();
  params.set('limit', String(limit));
  const title = contextTitle?.trim();
  if (title) {
    params.set('contextTitle', title);
  }
  return bffFetch<RecommendationsResponse>(
    `${BFF_API_PREFIX}/products/${encodeURIComponent(productId)}/recommendations?${params.toString()}`,
  );
}
