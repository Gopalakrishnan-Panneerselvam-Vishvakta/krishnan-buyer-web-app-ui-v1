import 'server-only';

import { bffFetch } from '../http';
import { BFF_API_PREFIX } from '../contract';
import type { DealsPageQuery, DealsPageResponse } from './types';

export async function getDeals(query: DealsPageQuery = {}): Promise<DealsPageResponse> {
  const params = new URLSearchParams();
  if (query.campaign) params.set('campaign', query.campaign);
  if (query.page != null) params.set('page', String(query.page));
  if (query.pageSize != null) params.set('pageSize', String(query.pageSize));
  if (query.sort) params.set('sort', query.sort);
  const qs = params.toString();
  return bffFetch<DealsPageResponse>(`${BFF_API_PREFIX}/deals${qs ? `?${qs}` : ''}`);
}
