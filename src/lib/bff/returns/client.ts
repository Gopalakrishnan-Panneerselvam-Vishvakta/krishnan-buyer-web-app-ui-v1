import 'server-only';

import { bffFetch } from '../http';
import { BFF_API_PREFIX } from '../contract';
import { normalizeReturnView, type ReturnView, type ReturnsListResponse } from './types';

export async function getReturns(): Promise<ReturnsListResponse> {
  const response = await bffFetch<ReturnsListResponse>(`${BFF_API_PREFIX}/returns`);
  return { ...response, items: response.items.map(normalizeReturnView) };
}

export async function getReturn(returnId: string): Promise<ReturnView> {
  const item = await bffFetch<ReturnView>(
    `${BFF_API_PREFIX}/returns/${encodeURIComponent(returnId)}`,
  );
  return normalizeReturnView(item);
}
