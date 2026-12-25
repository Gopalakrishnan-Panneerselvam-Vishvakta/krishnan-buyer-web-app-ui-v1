import 'server-only';

import { bffFetch } from '../http';
import { BFF_API_PREFIX } from '../contract';
import type { SellerStorefrontQuery, SellerStorefrontResponse } from './types';

export async function getSellerStorefront(
  query: SellerStorefrontQuery,
): Promise<SellerStorefrontResponse> {
  const params = new URLSearchParams();
  if (query.page != null) params.set('page', String(query.page));
  if (query.pageSize != null) params.set('pageSize', String(query.pageSize));
  if (query.sort) params.set('sort', query.sort);
  const qs = params.toString();
  return bffFetch<SellerStorefrontResponse>(
    `${BFF_API_PREFIX}/sellers/${encodeURIComponent(query.slug)}${qs ? `?${qs}` : ''}`,
  );
}
